"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { api, errMsg, type ContainerInfo } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Icon from "@/components/Icon";
import Flag, { StateFlag, exitCode, imageLabel, isAttention } from "@/components/Flag";
import { useUi } from "@/components/Providers";
import { Empty, ErrorBanner, IconButton, PageHead, SkeletonRows, timeAgo } from "@/components/Ui";

type Action = "start" | "stop" | "restart" | "remove";
type Filter = "all" | "running" | "stopped";
const cname = (c: ContainerInfo) => c.Names[0]?.replace(/^\//, "") ?? c.Id.slice(0, 12);
const done: Record<Action, string> = { start: "started", stop: "stopped", restart: "restarted", remove: "removed" };

export default function Containers() {
  const { data, error, loading, reload } = useApi<ContainerInfo[]>("/containers", 4000);
  const { toast, confirm } = useUi();
  const [busy, setBusy] = useState("");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [hoisted, setHoisted] = useState<Set<string>>(new Set());
  const seen = useRef<Record<string, string>>({});

  // A flag only "hoists" when a container's state actually changes, never on first load.
  useEffect(() => {
    if (!data) return;
    const next: Record<string, string> = {};
    const changed = new Set<string>();
    for (const c of data) {
      next[c.Id] = c.State;
      if (seen.current[c.Id] && seen.current[c.Id] !== c.State) changed.add(c.Id);
    }
    seen.current = next;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (changed.size) setHoisted((h) => new Set([...h, ...changed]));
  }, [data]);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (data ?? []).filter((c) => {
      if (filter === "running" && c.State !== "running") return false;
      if (filter === "stopped" && c.State === "running") return false;
      return !term || cname(c).toLowerCase().includes(term) || c.Image.toLowerCase().includes(term);
    });
  }, [data, q, filter]);

  async function act(c: ContainerInfo, action: Action) {
    const name = cname(c);
    if (action === "remove") {
      const ok = await confirm({
        title: `Remove ${name}?`,
        message: c.State === "running" ? "This container is running. It will be force-stopped and deleted. This can't be undone." : "The container will be deleted. This can't be undone.",
        confirmLabel: "Remove container",
        danger: true,
      });
      if (!ok) return;
    }
    setBusy(c.Id);
    try {
      if (action === "remove") await api.delete(`/containers/${c.Id}`, { params: { force: c.State === "running" } });
      else await api.post(`/containers/${c.Id}/${action}`);
      toast(`${name} ${done[action]}`);
      await reload();
    } catch (e) {
      toast(errMsg(e), "err");
    } finally {
      setBusy("");
    }
  }

  const total = data?.length ?? 0;
  const runningCount = data?.filter((c) => c.State === "running").length ?? 0;
  const filtered = rows.length !== total;
  const span = !data ? "Reading the Docker Engine…" : filtered ? `Showing ${rows.length} of ${total} containers · ${runningCount} running` : `${total} containers · ${runningCount} running`;

  return (
    <>
      <PageHead title="Containers" subtitle={span}>
        <button className="btn" onClick={reload}><Icon name="refresh" />Refresh</button>
        <Link href="/containers/create" className="btn primary"><Icon name="plus" />New container</Link>
      </PageHead>
      <ErrorBanner message={error} onRetry={reload} />

      <div className="card">
        <div className="card-head" style={{ flexWrap: "wrap" }}>
          <div className="search">
            <Icon name="search" />
            <input className="input" placeholder="Search name or image" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search containers" />
          </div>
          <div className="seg" role="group" aria-label="Filter by state">
            {(["all", "running", "stopped"] as Filter[]).map((f) => (
              <button key={f} className={filter === f ? "on" : ""} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f[0].toUpperCase() + f.slice(1)}</button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Container</th><th>Status</th><th>Ports</th><th>Created</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
            <tbody>
              {loading && <SkeletonRows cols={5} />}
              {rows.map((c) => {
                const running = c.State === "running";
                const disabled = busy === c.Id;
                const code = exitCode(c.Status);
                const attn = c.State === "exited" && isAttention(code);
                const ports = [...new Set(c.Ports.filter((p) => p.PublicPort).map((p) => `${p.PublicPort}→${p.PrivatePort}`))];
                return (
                  <tr key={c.Id} className={attn ? "attn" : ""}>
                    <td>
                      <div className="cell-title">{cname(c)}</div>
                      <div className="mono cell-sub" title={c.Image}>{imageLabel(c.Image)}</div>
                    </td>
                    <td><StateFlag state={c.State} status={c.Status} hoist={hoisted.has(c.Id)} /></td>
                    <td data-label="Ports">{ports.length ? <div className="chips">{ports.map((p) => <span key={p} className="chip">{p}</span>)}</div> : <span className="cell-sub">None</span>}</td>
                    <td className="cell-sub" data-label="Created">{timeAgo(c.Created)}</td>
                    <td>
                      <div className="row-actions">
                        {running
                          ? <IconButton icon="stop" label={`Stop ${cname(c)}`} disabled={disabled} onClick={() => act(c, "stop")} />
                          : <IconButton icon="play" label={`Start ${cname(c)}`} disabled={disabled} onClick={() => act(c, "start")} />}
                        <IconButton icon="restart" label={`Restart ${cname(c)}`} disabled={disabled} onClick={() => act(c, "restart")} />
                        <IconButton icon="trash" label={`Remove ${cname(c)}`} danger disabled={disabled} onClick={() => act(c, "remove")} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!loading && rows.length === 0 && (
          total === 0
            ? <Empty icon="box" title="No containers yet" text="Run a container from any image on Docker Hub."><Link href="/containers/create" className="btn primary"><Icon name="plus" />New container</Link></Empty>
            : <Empty icon="search" title="No matches" text="No container matches that search and filter. Clear the search or choose All." />
        )}
        <div className="tfoot">
          <div className="legend" aria-label="Flag key">
            <span><Flag state="running" />Running</span>
            <span><Flag state="exited" />Exited</span>
            <span><Flag state="created" />Created</span>
            <span><Flag state="paused" />Paused</span>
          </div>
          <span>Red marks an exit code other than 0 or 143 (SIGTERM).</span>
        </div>
      </div>
    </>
  );
}
