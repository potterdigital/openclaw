import type { ProgressCardStep } from "@openclaw/gateway-protocol";

const MAX_NAMED_ACTIVE_STEPS = 2;

export function progressStepLabel(
  steps: readonly ProgressCardStep[],
  step: ProgressCardStep,
): string {
  if (step.status !== "in_progress") {
    return step.step;
  }
  const active = steps.filter((entry) => entry.status === "in_progress").map((entry) => entry.step);
  const named = active.slice(0, MAX_NAMED_ACTIVE_STEPS).join(" + ");
  const hidden = active.length - MAX_NAMED_ACTIVE_STEPS;
  return hidden > 0 ? `${named} +${hidden}` : named;
}
