import type { PredictionMetrics, RankingWeights, Variant } from '@/features/project/types';

export function normalizedWeights(weights: RankingWeights): RankingWeights {
  const total = weights.affinity + weights.stability + weights.developability + weights.aggregationRisk || 1;
  return {
    affinity: weights.affinity / total,
    stability: weights.stability / total,
    developability: weights.developability / total,
    aggregationRisk: weights.aggregationRisk / total,
  };
}

export function weightedScore(metrics: PredictionMetrics, weights: RankingWeights): number {
  const w = normalizedWeights(weights);
  return metrics.affinity * w.affinity + metrics.stability * w.stability + metrics.developability * w.developability - metrics.aggregationRisk * w.aggregationRisk;
}

export function rankVariants(variants: Variant[], weights: RankingWeights) {
  return variants
    .filter((v) => v.predictions)
    .map((v) => ({ ...v, score: weightedScore(v.predictions!, weights) }))
    .sort((a, b) => (b.score! - a.score!) || (b.predictions!.confidence - a.predictions!.confidence) || a.notation.localeCompare(b.notation));
}
