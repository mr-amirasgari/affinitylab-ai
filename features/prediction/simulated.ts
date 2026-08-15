import type { PredictionMetrics, Variant } from '@/features/project/types';

function hash(text: string, salt = 0) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function metric(text: string, salt: number, low: number, high: number) {
  return Number((low + hash(text, salt) * (high - low)).toFixed(3));
}

export function simulatePrediction(variantNotation: string): PredictionMetrics {
  return {
    affinity: metric(variantNotation, 11, 0.42, 0.98),
    stability: metric(variantNotation, 29, 0.45, 0.97),
    developability: metric(variantNotation, 47, 0.4, 0.96),
    aggregationRisk: metric(variantNotation, 71, 0.05, 0.62),
    confidence: metric(variantNotation, 97, 0.68, 0.96),
  };
}

export function attachSimulatedPredictions(variants: Variant[]) {
  return variants.map((v) => ({ ...v, predictions: simulatePrediction(`${v.chain}:${v.notation}`) }));
}
