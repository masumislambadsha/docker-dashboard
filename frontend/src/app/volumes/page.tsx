"use client";
import { useState } from "react";
import { api, errMsg, type VolumeInfo } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Icon from "@/components/Icon";
import { useUi } from "@/components/Providers";
import { Empty, ErrorBanner, IconButton, PageHead, SkeletonRows } from "@/components/Ui";

export default function Volumes() {
  const { data, error, loading, reload } = useApi<VolumeInfo[]>("/volumes", 10000);
  const { toast, confirm } = useUi();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/volumes/create", { name });
      toast(`Volume ${name} created`);
      setName("");
      await reload();
    } catch (err) {
      toast(errMsg(err), "err");
    } finally {
      setBusy(false);
    }
  }
  async function remove(v: VolumeInfo) {
    const ok = await confirm({ title: `Remove volume?`, message: `“${v.Name}” and all data stored in it will be permanently deleted.`, confirmLabel: "Remove", danger: true });
    if (!ok) return;
    try {
      await api.delete(`/volumes/${encodeURIComponent(v.Name)}`);
      toast("Volume removed");
      await reload();
    } catch (err) {
      toast(errMsg(err), "err");
    }
  }

  return (
    <>
      <PageHead title="Volumes" subtitle="Persistent storage that outlives containers." />
      <ErrorBanner message={error} onRetry={reload} />
      <div className="card">
        <form className="inline-form" onSubmit={create}>
          <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="New volume name, e.g. my-volume" aria-label="Volume name" pattern="[a-zA-Z0-9][a-zA-Z0-9_.\-]*" title="Letters, numbers, _ . -" />
          <button className="btn primary" disabled={busy || !name.trim()}><Icon name="plus" />Create volume</button>
        </form>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Driver</th><th>Mountpoint</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
            <tbody>
              {loading && <SkeletonRows cols={4} />}
              {data?.map((v) => (
                <tr key={v.Name}>
                  <td className="cell-title" title={v.Name}>{v.Name.length > 36 ? <span className="mono">{v.Name.slice(0, 16)}…</span> : v.Name}</td>
                  <td data-label="Driver"><span className="chip system">{v.Driver}</span></td>
                  <td className="mono cell-sub" data-label="Mountpoint">{v.Mountpoint}</td>
                  <td><div className="row-actions"><IconButton icon="trash" label="Remove" danger onClick={() => remove(v)} /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && data?.length === 0 && <Empty icon="database" title="No volumes" text="Create a volume above to persist data between container runs." />}
      </div>
    </>
  );
}
