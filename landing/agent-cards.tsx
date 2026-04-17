"use client";

import { ContextAgentCard as NewContextAgentCard } from "./context-agent-card";
import { ParallelSessionsCard as NewParallelSessionsCard } from "./parallel-sessions-card";
import { AffinityAnalysisCard as NewAffinityAnalysisCard } from "./affinity-analysis-card";

import { SyntheticPanelsIllustration as NewSyntheticPanelsIllustration } from "./synthetic-panels-illustration";

// Context Agent Card - New FAANG-level design
export function ContextAgentCard() {
  return (
    <div className="w-full">
      <NewContextAgentCard />
    </div>
  );
}

// Parallel Sessions Card
export function ParallelSessionsCard() {
  return (
    <div className="w-full">
      <NewParallelSessionsCard />
    </div>
  );
}

// Affinity Analysis Card
export function AffinityAnalysisCard() {
  return (
    <div className="w-full">
      <NewAffinityAnalysisCard />
    </div>
  );
}

// Synthetic Panels Illustration
export function SyntheticPanelsIllustration() {
  return (
    <div className="w-full">
      <NewSyntheticPanelsIllustration />
    </div>
  );
}

