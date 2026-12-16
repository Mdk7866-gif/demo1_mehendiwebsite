"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { Design } from "@/data/designs";

const CatalogContext = createContext<{
  changes: Design[] | null;
  setChanges: Dispatch<SetStateAction<Design[] | null>>;
  unlocked: boolean;
  setUnlocked: (value: boolean) => void;
} | null>(null);

export function useDemoCatalog(initial: Design[]) {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error("The demo catalog provider is missing.");
  const { changes, setChanges, unlocked, setUnlocked } = catalog;
  return {
    designs: changes ?? initial,
    updateDesigns: (update: (current: Design[]) => Design[]) => setChanges((current) => update(current ?? initial)),
    unlocked,
    setUnlocked,
  };
}

export default function DemoCatalogProvider({ children }: { children: ReactNode }) {
  const [changes, setChanges] = useState<Design[] | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  return <CatalogContext.Provider value={{ changes, setChanges, unlocked, setUnlocked }}>{children}</CatalogContext.Provider>;
}
