import { AMINO_ACIDS } from './fasta';

export type SequenceStats = {
  length: number;
  counts: Record<string, number>;
  percentages: Record<string, number>;
};

export function computeSequenceStats(sequence: string): SequenceStats {
  const counts: Record<string, number> = {};
  for (const aa of AMINO_ACIDS) counts[aa] = 0;
  for (const aa of sequence) counts[aa] = (counts[aa] ?? 0) + 1;
  const percentages: Record<string, number> = {};
  for (const aa of Object.keys(counts)) percentages[aa] = sequence.length ? (counts[aa] / sequence.length) * 100 : 0;
  return { length: sequence.length, counts, percentages };
}
