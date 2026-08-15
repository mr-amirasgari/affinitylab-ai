import type { PredictionMetrics, Variant } from '@/features/project/types';

export type Objective = keyof Pick<PredictionMetrics, 'affinity' | 'stability' | 'developability' | 'aggregationRisk' | 'confidence'>;
const minimize = new Set<Objective>(['aggregationRisk']);

function atLeastAsGood(a: number, b: number, objective: Objective) {
  return minimize.has(objective) ? a <= b : a >= b;
}
function strictlyBetter(a: number, b: number, objective: Objective) {
  return minimize.has(objective) ? a < b : a > b;
}

export function isDominated(candidate: Variant, others: Variant[], objectives: Objective[]) {
  if (!candidate.predictions) return true;
  return others.some((other) => {
    if (!other.predictions || other.id === candidate.id) return false;
    const noWorse = objectives.every((o) => atLeastAsGood(other.predictions![o], candidate.predictions![o], o));
    const oneBetter = objectives.some((o) => strictlyBetter(other.predictions![o], candidate.predictions![o], o));
    return noWorse && oneBetter;
  });
}

export function paretoFront(variants: Variant[], objectives: Objective[]) {
  return variants.filter((v) => !isDominated(v, variants, objectives));
}
