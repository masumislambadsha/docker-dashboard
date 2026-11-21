"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

interface Toast { id: number; kind: "ok" | "err"; text: string }
interface ConfirmOpts { title: string; message: string; confirmLabel?: string; danger?: boolean }
interface Ctx {
  toast: (text: string, kind?: "ok" | "err") => void;
  confirm: (opts: ConfirmOpts) => Promise<boolean>;
}
const UiContext = createContext<Ctx | null>(null);

export function useUi() {
  const c = useContext(UiContext);
  if (!c) throw new Error("useUi must be used inside <Providers>");
  return c;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [dialog, setDialog] = useState<(ConfirmOpts & { resolve: (v: boolean) => void }) | null>(null);
  const nextId = useRef(1);
  const opener = useRef<HTMLElement | null>(null);

  const toast = useCallback((text: string, kind: "ok" | "err" = "ok") => {
    const id = nextId.current++;
    setToasts((t) => [...t, { id, kind, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), kind === "err" ? 6000 : 3500);
  }, []);

  const confirm = useCallback(
    (opts: ConfirmOpts) =>
      new Promise<boolean>((resolve) => {
        opener.current = document.activeElement as HTMLElement | null; // before autoFocus moves it
        setDialog({ ...opts, resolve });
      }),
    [],
  );

  function close(v: boolean) {
    dialog?.resolve(v);
    setDialog(null);
  }

  useEffect(() => {
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { dialog.resolve(false); setDialog(null); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); opener.current?.focus?.(); };
  }, [dialog]);

  return (
    <UiContext.Provider value={{ toast, confirm }}>
      {children}
      {dialog && (
        <div className="overlay" onClick={() => close(false)}>
          <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="dlg-title">{dialog.title}</h2>
            <p>{dialog.message}</p>
            <div className="actions">
              <button className="btn" autoFocus={dialog.danger} onClick={() => close(false)}>Cancel</button>
              <button className={`btn ${dialog.danger ? "danger" : "primary"}`} autoFocus={!dialog.danger} onClick={() => close(true)}>
                {dialog.confirmLabel ?? "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.kind}`}>
            <Icon name={t.kind === "ok" ? "check" : "alert"} />
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </UiContext.Provider>
  );
}
