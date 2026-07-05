"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { LeadPayload } from "@/types/lead";

const initialLead: LeadPayload = {
  name: "",
  phone: "",
  idea: "",
  budget: "",
  services: [],
};

type LeadFlowContextValue = {
  lead: LeadPayload;
  hydrated: boolean;
  setField: <Key extends keyof LeadPayload>(key: Key, value: LeadPayload[Key]) => void;
};

const LeadFlowContext = createContext<LeadFlowContextValue | null>(null);

export function LeadFlowProvider({ children }: { children: React.ReactNode }) {
  const [lead, setLead] = useState<LeadPayload>(initialLead);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem("scopenest-lead");
      if (saved) setLead({ ...initialLead, ...(JSON.parse(saved) as Partial<LeadPayload>) });
    } catch {
      window.sessionStorage.removeItem("scopenest-lead");
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.sessionStorage.setItem("scopenest-lead", JSON.stringify(lead));
  }, [hydrated, lead]);

  const value = useMemo<LeadFlowContextValue>(
    () => ({
      lead,
      hydrated,
      setField: (key, value) => setLead((current) => ({ ...current, [key]: value })),
    }),
    [hydrated, lead],
  );

  return <LeadFlowContext.Provider value={value}>{children}</LeadFlowContext.Provider>;
}

export function useLeadFlow() {
  const context = useContext(LeadFlowContext);
  if (!context) throw new Error("useLeadFlow must be used within LeadFlowProvider");
  return context;
}
