"use client";
import { useState } from "react";
import { api, errMsg, type ContainerInfo, type NetworkDetail, type NetworkInfo } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Icon from "@/components/Icon";
import { useUi } from "@/components/Providers";
import { Drawer, Empty, ErrorBanner, IconButton, PageHead, SkeletonRows } from "@/components/Ui";

const SYSTEM = ["bridge", "host", "none"];

export default function Networks() {
  const { data, error, loading, reload } = useApi<NetworkInfo[]>("/networks", 10000);
  const containers = useApi<ContainerInfo[]>("/containers");
  const { toast, confirm } = useUi();
  const [name, setName] = useState("");
  const [subnet, setSubnet] = useState("");
  const [gateway, setGateway] = useState("");
  const [busy, setBusy] = useState(false);
  const [detail, setDetail] = useState<NetworkDetail | null>(null);
  const [pick, setPick] = useState("");

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/networks/create", { name, driver: "bridge", subnet: subnet || undefined, gateway: gateway || undefined });
      toast(`Network ${name} created`);
      setName(""); setSubnet(""); setGateway("");
      await reload();
    } catch (err) {
      toast(errMsg(err), "err");
    } finally {
      setBusy(false);
    }
  }
  async function remove(n: NetworkInfo) {
    const ok = await confirm({ title: "Remove network?", message: `“${n.Name}” will be deleted. Containers must be disconnected from it first.`, confirmLabel: "Remove", danger: true });
    if (!ok) return;
    try {
      await api.delete(`/networks/${n.Id}`);
      toast("Network removed");
      if (detail?.Id === n.Id) setDetail(null);
      await reload();
    } catch (err) {
      toast(errMsg(err), "err");
    }
  }
  async function inspect(id: string) {
    try {
      setDetail((await api.get<NetworkDetail>(`/networks/${id}`)).data);
      containers.reload();
    } catch (err) {
      toast(errMsg(err), "err");
    }
  }
  async function link(kind: "connect" | "disconnect", container: string) {
    if (!detail) return;
    try {
      await api.post(`/networks/${detail.Id}/${kind}`, { container });
      toast(`${container} ${kind}ed`);
      setPick("");
      await inspect(detail.Id);
    } catch (err) {
      toast(errMsg(err), "err");
    }
  }

  const attached = Object.values(detail?.Containers ?? {}).map((c) => c.Name);
  const connectable = (containers.data ?? []).filter((c) => c.State === "running").map((c) => c.Names[0]?.replace(/^\//, "") ?? c.Id).filter((n) => !attached.includes(n));
  const ipam = detail?.IPAM?.Config?.[0];

  return (
    <>
      <PageHead title="Networks" subtitle="Control how containers talk to each other." />
      <ErrorBanner message={error} onRetry={reload} />

      <form className="card card-pad form-stack" style={{ marginBottom: 20 }} onSubmit={create}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input className="input" style={{ flex: 1, minWidth: 220 }} required value={name} onChange={(e) => setName(e.target.value)} placeholder="New network name, e.g. my-network" aria-label="Network name" />
          <button className="btn primary" disabled={busy || !name.trim()}><Icon name="plus" />Create network</button>
        </div>
        <details className="adv">
          <summary>Advanced: custom subnet &amp; gateway</summary>
          <div className="row-2">
            <div className="field"><label htmlFor="subnet">Subnet</label><input id="subnet" className="input mono" value={subnet} onChange={(e) => setSubnet(e.target.value)} placeholder="172.28.0.0/16" /></div>
            <div className="field"><label htmlFor="gw">Gateway</label><input id="gw" className="input mono" value={gateway} onChange={(e) => setGateway(e.target.value)} placeholder="172.28.0.1" /></div>
          </div>
        </details>
      </form>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Driver</th><th>Scope</th><th>ID</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
            <tbody>
              {loading && <SkeletonRows cols={5} />}
              {data?.map((n) => (
                <tr key={n.Id}>
                  <td><span className="cell-title">{n.Name}</span>{SYSTEM.includes(n.Name) && <span className="chip system" style={{ marginLeft: 8 }}>system</span>}</td>
                  <td data-label="Driver">{n.Driver}</td>
                  <td className="cell-sub" data-label="Scope">{n.Scope}</td>
                  <td className="mono cell-sub" data-label="ID">{n.Id.slice(0, 12)}</td>
                  <td>
                    <div className="row-actions">
                      <IconButton icon="eye" label="Inspect" onClick={() => inspect(n.Id)} />
                      <IconButton icon="trash" label={SYSTEM.includes(n.Name) ? "System networks can’t be removed" : "Remove"} danger disabled={SYSTEM.includes(n.Name)} onClick={() => remove(n)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && data?.length === 0 && <Empty icon="network" title="No networks" text="Create a network to connect containers together." />}
      </div>

      {detail && (
        <Drawer title={detail.Name} onClose={() => setDetail(null)}>
          <dl className="kv">
            <dt>Driver</dt><dd>{detail.Driver}</dd>
            <dt>Scope</dt><dd>{detail.Scope}</dd>
            <dt>Subnet</dt><dd className="mono">{ipam?.Subnet ?? "–"}</dd>
            <dt>Gateway</dt><dd className="mono">{ipam?.Gateway ?? "–"}</dd>
            <dt>ID</dt><dd className="mono">{detail.Id.slice(0, 24)}</dd>
          </dl>
          <div>
            <h2 style={{ marginBottom: 10 }}>Connected containers</h2>
            <div className="list">
              {attached.length === 0 && <p className="cell-sub">No containers connected.</p>}
              {Object.values(detail.Containers ?? {}).map((c) => (
                <div key={c.Name} className="list-item">
                  <div><div className="cell-title">{c.Name}</div><div className="mono cell-sub">{c.IPv4Address}</div></div>
                  <button className="btn" onClick={() => link("disconnect", c.Name)}>Disconnect</button>
                </div>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="connect">Connect a running container</label>
            <div style={{ display: "flex", gap: 8 }}>
              <select id="connect" className="input" value={pick} onChange={(e) => setPick(e.target.value)}>
                <option value="">{connectable.length ? "Choose a container…" : "No running containers available"}</option>
                {connectable.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
              <button className="btn primary" disabled={!pick} onClick={() => link("connect", pick)}><Icon name="link" />Connect</button>
            </div>
          </div>
        </Drawer>
      )}
    </>
  );
}
