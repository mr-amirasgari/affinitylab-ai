export type Chain = 'Heavy' | 'Light';

export type CdrRange = {
  chain: Chain;
  label: string;
  start: number;
  end: number;
};

export type PredictionMetrics = {
  affinity: number;
  stability: number;
  developability: number;
  aggregationRisk: number;
  confidence: number;
};

export type RankingWeights = {
  affinity: number;
  stability: number;
  developability: number;
  aggregationRisk: number;
};

export type Variant = {
  id: string;
  chain: Chain;
  position: number;
  wildType: string;
  mutant: string;
  notation: string;
  cdrLabel?: string;
  predictions?: PredictionMetrics;
  score?: number;
  isPareto?: boolean;
  selected?: boolean;
};

export type ValidationRecord = {
  variantId: string;
  experimentalAffinity?: number;
  notes?: string;
  comparisonComplete?: boolean;
};

export type OptimizationRound = {
  round: number;
  generated: number;
  predicted: number;
  filtered: number;
  pareto: number;
  selected: number;
};

export type AntibodyProject = {
  id: string;
  name: string;
  targetName: string;
  heavySequence: string;
  lightSequence: string;
  cdrRanges: CdrRange[];
  variants: Variant[];
  rankingWeights: RankingWeights;
  selectedVariantIds: string[];
  validationRecords: ValidationRecord[];
  optimizationRound: number;
  createdAt: string;
  updatedAt: string;
  isDemo: boolean;
};
