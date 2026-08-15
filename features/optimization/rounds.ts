import type { OptimizationRound, Variant } from '@/features/project/types';

export function buildOptimizationRound(variants: Variant[], round: number): OptimizationRound {
  const predicted = variants.filter((v) => v.predictions).length;
  const filtered = Math.min(predicted, Math.max(0, Math.round(predicted * 0.42)));
  const pareto = variants.filter((v) => v.isPareto).length || Math.min(filtered, Math.max(0, Math.round(filtered * 0.3)));
  const selected = variants.filter((v) => v.selected).length || Math.min(pareto, 5);
  return { round, generated: variants.length, predicted, filtered, pareto, selected };
}
