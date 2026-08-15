import type { AntibodyProject, CdrRange } from './types';
import { generateSingleSubstitutions } from '@/features/mutation/generate';
import { attachSimulatedPredictions } from '@/features/prediction/simulated';
import { rankVariants } from '@/features/ranking/score';
import { paretoFront } from '@/features/pareto/pareto';

const heavy = 'EVQLVESGGGLVQPGGSLRLSCAASGFNIKDTYIHWVRQAPGKGLEWVARIYPTNGYTRYADSVKGRFTISADTSKNTAYLQMNSLRAEDTAVYYCSRWGGDGFYAMDYWGQGTLVTVSS';
const light = 'DIQMTQSPSSLSASVGDRVTITCRASQDVNTAVAWYQQKPGKAPKLLIYSASFLYSGVPSRFSGSRSGTDFTLTISSLQPEDFATYYCQQHYTTPPTFGQGTKVEIK';
const cdrRanges: CdrRange[] = [
  { chain: 'Heavy', label: 'CDR-H1', start: 26, end: 35 },
  { chain: 'Heavy', label: 'CDR-H2', start: 50, end: 65 },
  { chain: 'Heavy', label: 'CDR-H3', start: 95, end: 107 },
  { chain: 'Light', label: 'CDR-L1', start: 24, end: 34 },
  { chain: 'Light', label: 'CDR-L2', start: 50, end: 56 },
  { chain: 'Light', label: 'CDR-L3', start: 89, end: 97 },
];
const weights = { affinity: 0.45, stability: 0.25, developability: 0.2, aggregationRisk: 0.1 };

export function cloneDemoProject(): AntibodyProject {
  const base = generateSingleSubstitutions(heavy, [28, 31, 52, 54, 58, 100], 'Heavy', cdrRanges);
  const predicted = attachSimulatedPredictions(base);
  const ranked = rankVariants(predicted, weights);
  const frontIds = new Set(paretoFront(ranked.slice(0, 70), ['affinity', 'stability', 'developability']).map((v) => v.id));
  const variants = ranked.map((v, i) => ({ ...v, isPareto: frontIds.has(v.id), selected: i < 5 }));
  const now = new Date().toISOString();
  return {
    id: 'demo-her2',
    name: 'HER2 Antibody Optimization — Demo',
    targetName: 'HER2',
    heavySequence: heavy,
    lightSequence: light,
    cdrRanges,
    variants,
    rankingWeights: weights,
    selectedVariantIds: variants.slice(0, 5).map((v) => v.id),
    validationRecords: variants.slice(0, 10).map((v) => ({ variantId: v.id })),
    optimizationRound: 2,
    createdAt: now,
    updatedAt: now,
    isDemo: true,
  };
}
