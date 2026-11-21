/** Signal-flag glyphs for container state. Drawn once, one stroke weight, always paired with a text label. */
const G = "#2DD4A0", S = "#4B5563", R = "#C42B38", A = "#F5B83D", K = "#1B1F24", W = "#FFFFFF";

function art(state: string) {
  switch (state) {
    case "running": // solid green
      return <rect width="24" height="16" fill={G} />;
    case "exited": // slate field, white saltire
      return <><rect width="24" height="16" fill={S} /><path d="M0 0 24 16M24 0 0 16" stroke={W} strokeWidth="3.4" /></>;
    case "created": // slate field, white centre square
      return <><rect width="24" height="16" fill={S} /><rect x="7" y="4" width="10" height="8" fill={W} /></>;
    case "paused": // quartered amber and graphite
      return <><rect width="24" height="16" fill={A} /><rect width="12" height="8" fill={K} /><rect x="12" y="8" width="12" height="8" fill={K} /></>;
    case "restarting": // red field, amber cross
      return <><rect width="24" height="16" fill={R} /><rect x="10" width="4" height="16" fill={A} /><rect y="6" width="24" height="4" fill={A} /></>;
    case "dead": // diagonal red and amber
      return <><rect width="24" height="16" fill={R} /><path d="M0 0H24L0 16Z" fill={A} /></>;
    default:
      return <rect x="1" y="1" width="22" height="14" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="3 2" />;
  }
}

export default function Flag({ state, hoist = false }: { state: string; hoist?: boolean }) {
  return (
    <svg key={state} className={`flag ${hoist ? "hoist" : ""}`} width="24" height="16" viewBox="0 0 24 16" aria-hidden="true">
      <g>{art(state)}</g>
      <rect x="0.5" y="0.5" width="23" height="15" fill="none" stroke="var(--flag-edge)" />
    </svg>
  );
}

export function exitCode(status: string): number | null {
  const m = /Exited \((-?\d+)\)/.exec(status);
  return m ? Number(m[1]) : null;
}

/** Exit 0 is clean and 143 is SIGTERM, what a normal `docker stop` produces. Anything else is worth a look. */
export const isAttention = (code: number | null) => code !== null && code !== 0 && code !== 143;

/** Image references can come back as a bare content hash; show it short. */
export const imageLabel = (image: string) => (image.startsWith("sha256:") ? image.slice(0, 19) : image);

const label: Record<string, string> = {
  running: "Running", exited: "Exited", created: "Created", paused: "Paused",
  restarting: "Restarting", dead: "Dead", removing: "Removing",
};

/** Flag plus text label; a non-zero exit code is the one thing that turns red. */
export function StateFlag({ state, status = "", hoist = false }: { state: string; status?: string; hoist?: boolean }) {
  const code = state === "exited" ? exitCode(status) : null;
  const bad = isAttention(code);
  return (
    <span className="state">
      <Flag state={state} hoist={hoist} />
      <span className="state-label">{label[state] ?? state}</span>
      {code !== null && <span className={`state-code ${bad ? "bad" : ""}`}>({code})</span>}
    </span>
  );
}

export function Logo() {
  return (
    <svg className="logo-flag" width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M4 3v24" stroke="#F2F4F6" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 5h20l-5 5 5 5H6z" fill={G} />
      <path d="M6 15h14v8H6z" fill={S} />
      <path d="M6 15l14 8M20 15 6 23" stroke={W} strokeWidth="1.6" />
    </svg>
  );
}
