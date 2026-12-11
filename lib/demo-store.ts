"use client";

import { useCallback, useEffect, useState } from "react";

export type PipelineStage = "Consultations" | "Quote review" | "Onboarding" | "Active restoration";

export type DemoDocument = {
  id: string;
  name: string;
  category: string;
  addedAt: string;
  status: "Pending review" | "Approved";
};

export type DemoMessage = {
  id: string;
  author: "client" | "staff";
  body: string;
  sentAt: string;
};

export type DemoClient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  stage: PipelineStage;
  updatedAt: string;
  onboarding: {
    personalInfo: boolean;
    identitySubmitted: boolean;
    identityApproved: boolean;
    agreementSigned: boolean;
    creditReportUploaded: boolean;
  };
  documents: DemoDocument[];
  messages: DemoMessage[];
  quote?: { service: string; amount: number; status: "Draft" | "Ready" | "Accepted" };
};

export type ConsultationRequest = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  notes: string;
  createdAt: string;
};

export type DemoState = {
  clients: DemoClient[];
  consultationRequests: ConsultationRequest[];
};

const STORAGE_KEY = "bncc-demo-state-v2";
const STORE_EVENT = "bncc-demo-store-change";

const seedClients: DemoClient[] = [
  {
    id: "jordan-miller",
    name: "Jordan Miller",
    email: "jordan@example.com",
    phone: "(404) 555-0148",
    stage: "Onboarding",
    updatedAt: "Today, 9:42 AM",
    onboarding: { personalInfo: true, identitySubmitted: true, identityApproved: false, agreementSigned: false, creditReportUploaded: false },
    documents: [{ id: "doc-id", name: "government-id.pdf", category: "Identity", addedAt: "Today, 9:42 AM", status: "Pending review" }],
    messages: [
      { id: "m1", author: "staff", body: "Welcome to your BNCC portal. I will review each onboarding item and keep you updated here.", sentAt: "Yesterday, 4:18 PM" },
    ],
    quote: { service: "Personal credit assessment", amount: 1400, status: "Ready" },
  },
  ...[
    ["amelia-reed", "Amelia Reed", "Consultations"],
    ["marcus-cole", "Marcus Cole", "Consultations"],
    ["diana-lewis", "Diana Lewis", "Quote review"],
    ["taylor-ford", "Taylor Ford", "Quote review"],
    ["sam-patel", "Sam Patel", "Onboarding"],
    ["nina-brooks", "Nina Brooks", "Active restoration"],
    ["chris-young", "Chris Young", "Active restoration"],
  ].map(([id, name, stage], index) => ({
    id,
    name,
    email: `${id}@example.com`,
    phone: `(404) 555-01${50 + index}`,
    stage: stage as PipelineStage,
    updatedAt: index % 2 ? "Yesterday" : "2 hours ago",
    onboarding: { personalInfo: stage !== "Consultations", identitySubmitted: stage === "Onboarding" || stage === "Active restoration", identityApproved: stage === "Active restoration", agreementSigned: stage === "Active restoration", creditReportUploaded: stage === "Active restoration" },
    documents: [],
    messages: [],
  })),
];

export const initialDemoState: DemoState = { clients: seedClients, consultationRequests: [] };

function loadState(): DemoState {
  if (typeof window === "undefined") return initialDemoState;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) as DemoState : initialDemoState;
  } catch {
    return initialDemoState;
  }
}

function saveState(state: DemoState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent(STORE_EVENT));
  void fetch("/api/demo-state", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(state),
  }).catch(() => undefined);
}

export function useDemoStore() {
  const [state, setState] = useState<DemoState>(initialDemoState);

  useEffect(() => {
    const sync = () => setState(loadState());
    sync();
    void fetch("/api/demo-state", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload: { state?: DemoState } | null) => {
        if (!payload?.state) return;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload.state));
        setState(payload.state);
      })
      .catch(() => undefined);
    window.addEventListener("storage", sync);
    window.addEventListener(STORE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(STORE_EVENT, sync);
    };
  }, []);

  const update = useCallback((updater: (current: DemoState) => DemoState) => {
    const current = loadState();
    const next = updater(current);
    saveState(next);
    setState(next);
  }, []);

  const reset = useCallback(() => {
    saveState(initialDemoState);
    setState(initialDemoState);
  }, []);

  return { state, update, reset };
}

export function createDemoId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
