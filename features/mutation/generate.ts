import { AMINO_ACIDS } from '@/features/sequence/fasta';
import type { CdrRange, Chain, Variant } from '@/features/project/types';

export function cdrForPosition(chain: Chain, position: number, ranges: CdrRange[]) {
  return ranges.find((r) => r.chain === chain && position >= r.start && position <= r.end)?.label;
}

export function generateSingleSubstitutions(
  sequence: string,
  positions: number[],
  chain: Chain,
  ranges: CdrRange[] = [],
): Variant[] {
  const unique = [...new Set(positions)].sort((a, b) => a - b);
  const result: Variant[] = [];
  for (const position of unique) {
    if (position < 1 || position > sequence.length) throw new Error(`Position ${position} is outside the sequence`);
    const wildType = sequence[position - 1];
    for (const mutant of AMINO_ACIDS) {
      if (mutant === wildType) continue;
      const notation = `${wildType}${position}${mutant}`;
      result.push({
        id: `${chain[0]}-${notation}`,
        chain,
        position,
        wildType,
        mutant,
        notation,
        cdrLabel: cdrForPosition(chain, position, ranges),
      });
    }
  }
  return result;
}
