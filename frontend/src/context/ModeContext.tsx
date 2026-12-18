import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Mode } from "../types";

interface ModeContextValue {
  mode: Mode;
  setMode: (m: Mode) => void;
  cycleMode: () => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);

const ORDER: Mode[] = ["day", "night", "focus"];

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("day");

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", mode === "night" ? "night" : "day");
    root.setAttribute("data-focus", mode === "focus" ? "true" : "false");
  }, [mode]);

  const cycleMode = () => {
    const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
    setMode(next);
  };

  return <ModeContext.Provider value={{ mode, setMode, cycleMode }}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within ModeProvider");
  return ctx;
}
