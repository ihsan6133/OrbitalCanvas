import { LabelManager } from "./LabelManager";
import type { LabelState } from "./labelState";

export const labelManager = new LabelManager();

export const labels = $state<LabelState[]>([]);

export function syncLabels() {
  labels.length = 0;
  labels.push(...labelManager.getAll());
}