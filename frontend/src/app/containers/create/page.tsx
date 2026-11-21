"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, errMsg } from "@/lib/api";
import Icon from "@/components/Icon";
import { useUi } from "@/components/Providers";
import { ErrorBanner, PageHead } from "@/components/Ui";

const presets = [
  { image: "nginx:alpine", name: "web", port: "8080:80", note: "Web server" },
  { image: "redis:alpine", name: "cache", port: "6379:6379", note: "In-memory store" },
  { image: "httpd:alpine", name: "apache", port: "8081:80", note: "Apache web server" },
  { image: "busybox", name: "", port: "", note: "Tiny utility image" },
];

export default function CreateContainer() {
  const router = useRouter();
  const { toast } = useUi();
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [port, setPort] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.post("/containers/create", { image, name, port });
      toast(`${name || image} is running`);
      router.push("/containers");
    } catch (err) {
      setError(errMsg(err));
      setBusy(false);
    }
  }

  return (
    <>
      <PageHead title="New container" subtitle="Pull an image if needed and run it." />
      <ErrorBanner message={error} />
      <div className="split">
        <form className="card card-pad form-stack" onSubmit={submit}>
          <div className="field">
            <label htmlFor="image">Image</label>
            <input id="image" className="input mono" required autoFocus value={image} onChange={(e) => setImage(e.target.value)} placeholder="nginx:alpine" />
            <span className="hint">Any image from Docker Hub. It will be pulled automatically if it isn’t local.</span>
          </div>
          <div className="row-2">
            <div className="field">
              <label htmlFor="name">Container name <span className="cell-sub">(optional)</span></label>
              <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="my-nginx" pattern="[a-zA-Z0-9][a-zA-Z0-9_.\-]*" title="Letters, numbers, _ . -" />
            </div>
            <div className="field">
              <label htmlFor="port">Port mapping <span className="cell-sub">(optional)</span></label>
              <input id="port" className="input mono" value={port} onChange={(e) => setPort(e.target.value)} placeholder="8080:80" pattern="\d{1,5}:\d{1,5}(/(tcp|udp))?" title="host:container, e.g. 8080:80" />
              <span className="hint">host:container</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button type="button" className="btn" onClick={() => router.back()}>Cancel</button>
            <button className="btn primary" disabled={busy || !image.trim()}>
              {busy ? <><Icon name="refresh" className="spin" />Pulling & starting…</> : <><Icon name="play" />Run container</>}
            </button>
          </div>
        </form>

        <div className="card">
          <div className="card-head"><h2>Quick start</h2></div>
          <div className="presets">
            {presets.map((p) => (
              <button key={p.image} type="button" className="preset" onClick={() => { setImage(p.image); setName(p.name); setPort(p.port); }}>
                <div><b className="mono">{p.image}</b><span>{p.note}</span></div>
                {p.port && <span className="chip">{p.port}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
