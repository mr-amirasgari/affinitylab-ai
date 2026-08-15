export const AMINO_ACIDS = 'ACDEFGHIKLMNPQRSTVWY'.split('');
const VALID = new Set(AMINO_ACIDS);

export function parseFasta(input: string): { header: string | null; sequence: string } {
  const lines = input.trim().split(/\r?\n/);
  let header: string | null = null;
  if (lines[0]?.trim().startsWith('>')) header = lines.shift()!.trim().slice(1).trim() || null;
  const sequence = lines.join('').replace(/\s+/g, '').toUpperCase();
  return { header, sequence };
}

export function validateProteinSequence(sequence: string) {
  const invalidSymbols = [...new Set(sequence.toUpperCase().split('').filter((c) => !VALID.has(c)))].sort();
  return { valid: sequence.length > 0 && invalidSymbols.length === 0, invalidSymbols };
}
