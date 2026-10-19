import type { FlowNode, KillStage } from "@/lib/data";
import type { FlowStep } from "./FlowDiagram";

/** Architecture nodes ("Title\nsub") as steps; the AI step takes the accent. */
export const architectureSteps = (nodes: FlowNode[]): FlowStep[] =>
  nodes.map((n) => {
    const [title, ...rest] = n.label.split("\n");
    return { title, sub: rest.join(" "), strong: n.kind === "ai" };
  });

/** Kill-chain stages as steps; the impact stage takes the accent. */
export const killChainSteps = (stages: KillStage[]): FlowStep[] =>
  stages.map((s, i) => ({ title: s.label, sub: s.technique, strong: i === stages.length - 1 }));
