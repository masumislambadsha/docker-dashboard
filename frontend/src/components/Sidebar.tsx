"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { Logo } from "./Flag";
import { useApi } from "@/lib/useApi";
import type { ContainerInfo, NetworkInfo, VolumeInfo } from "@/lib/api";

const links = [
  { href: "/", label: "Overview", icon: "grid" },
  { href: "/containers", label: "Containers", icon: "box", key: "c" },
  { href: "/volumes", label: "Volumes", icon: "database", key: "v" },
  { href: "/networks", label: "Networks", icon: "network", key: "n" },
] as const;

export default function Sidebar() {
  const path = usePathname();
  const c = useApi<ContainerInfo[]>("/containers", 5000);
  const v = useApi<VolumeInfo[]>("/volumes", 15000);
  const n = useApi<NetworkInfo[]>("/networks", 15000);
  const h = useApi<{ status: string; docker: string }>("/health", 10000);
  const counts = { c: c.data?.length, v: v.data?.length, n: n.data?.length };
  const up = !!h.data && !h.error;

  return (
    <aside className="sidebar">
      <Link href="/" className="logo" aria-label="Dockyard home">
        <Logo />
        Dockyard
      </Link>
      <nav aria-label="Main" style={{ display: "contents" }}>
        {links.map((l) => {
          const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
          const count = "key" in l ? counts[l.key] : undefined;
          return (
            <Link key={l.href} href={l.href} className={`nav-link ${active ? "active" : ""}`} aria-current={active ? "page" : undefined}>
              <Icon name={l.icon} />
              {l.label}
              {count !== undefined && <span className="count">{count}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="engine" title={h.error || undefined}>
        <span className={`dot ${up ? "ok" : h.loading ? "" : "bad"}`} />
        <div>
          <b>{up ? "Engine connected" : h.loading ? "Connecting…" : "Engine unreachable"}</b>
          {up ? `Docker ${h.data?.docker}` : "Check that the backend is running"}
        </div>
      </div>
    </aside>
  );
}
