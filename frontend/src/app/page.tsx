"use client";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import type { ContainerInfo, NetworkInfo, VolumeInfo } from "@/lib/api";
import Icon from "@/components/Icon";
import { StateFlag, exitCode, imageLabel, isAttention } from "@/components/Flag";
import { Empty, ErrorBanner, PageHead, timeAgo } from "@/components/Ui";

const cname = (c: ContainerInfo) => c.Names[0]?.replace(/^\//, "") ?? c.Id.slice(0, 12);

export default function Overview() {
  const c = useApi<ContainerInfo[]>("/containers", 5000);
  const v = useApi<VolumeInfo[]>("/volumes", 15000);
  const n = useApi<NetworkInfo[]>("/networks", 15000);
  const error = c.error || v.error || n.error;
  const all = c.data ?? [];
  const running = all.filter((x) => x.State === "running").length;
  const attention = all.filter((x) => (x.State === "exited" && isAttention(exitCode(x.Status))) || x.State === "dead");
  const recent = [...all].sort((a, b) => b.Created - a.Created).slice(0, 6);
  const loaded = !!c.data && !!v.data && !!n.data;

  const resources = [
    { href: "/containers", label: "Containers", value: c.data?.length, detail: c.data ? `${running} running, ${all.length - running} stopped` : "" },
    { href: "/volumes", label: "Volumes", value: v.data?.length, detail: "" },
    { href: "/networks", label: "Networks", value: n.data?.length, detail: "" },
  ];

  return (
    <>
      <PageHead
        title="Overview"
        subtitle={loaded ? `${all.length} containers, ${running} running · ${v.data?.length} volumes · ${n.data?.length} networks` : "Reading the Docker Engine…"}
      >
        <Link href="/containers/create" className="btn primary"><Icon name="plus" />New container</Link>
      </PageHead>
      <ErrorBanner message={error} onRetry={() => { c.reload(); v.reload(); n.reload(); }} />

      <div className="overview">
        <section className="card" aria-labelledby="attn">
          <div className="card-head"><h2 id="attn">Needs attention</h2></div>
          {c.loading ? (
            <div className="card-pad" style={{ display: "grid", gap: 14 }}><div className="skel" /><div className="skel" /></div>
          ) : attention.length === 0 ? (
            <p className="ok-note"><Icon name="check" />No container has exited with an error code.</p>
          ) : (
            <ul className="attn-list">
              {attention.map((x) => (
                <li key={x.Id}>
                  <div><div className="cell-title">{cname(x)}</div><div className="mono cell-sub" title={x.Image}>{imageLabel(x.Image)}</div></div>
                  <StateFlag state={x.State} status={x.Status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card" aria-labelledby="res">
          <div className="card-head"><h2 id="res">Resources</h2></div>
          <table>
            <tbody>
              {resources.map((r) => (
                <tr key={r.label}>
                  <td className="cell-title">{r.label}</td>
                  <td className="mono">{r.value ?? "–"}</td>
                  <td className="cell-sub">{r.detail}</td>
                  <td><div className="row-actions"><Link href={r.href} className="btn">Manage</Link></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="card" aria-labelledby="recent">
        <div className="card-head">
          <h2 id="recent">Recent containers</h2>
          <Link href="/containers" className="btn">View all</Link>
        </div>
        {!c.loading && recent.length === 0 ? (
          <Empty icon="box" title="No containers yet" text="Run your first container from an image like nginx or redis.">
            <Link href="/containers/create" className="btn primary"><Icon name="plus" />New container</Link>
          </Empty>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Container</th><th>Status</th><th>Created</th></tr></thead>
              <tbody>
                {recent.map((x) => (
                  <tr key={x.Id} className={x.State === "exited" && isAttention(exitCode(x.Status)) ? "attn" : ""}>
                    <td><div className="cell-title">{cname(x)}</div><div className="mono cell-sub" title={x.Image}>{imageLabel(x.Image)}</div></td>
                    <td><StateFlag state={x.State} status={x.Status} /></td>
                    <td className="cell-sub" data-label="Created">{timeAgo(x.Created)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
