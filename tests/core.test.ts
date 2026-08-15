import { describe, expect, it } from 'vitest';
import { parseFasta, validateProteinSequence } from '@/features/sequence/fasta';
import { generateSingleSubstitutions } from '@/features/mutation/generate';
import { simulatePrediction } from '@/features/prediction/simulated';
import { weightedScore } from '@/features/ranking/score';
import { paretoFront } from '@/features/pareto/pareto';

describe('AffinityLab computational core',()=>{
  it('parses and validates FASTA',()=>{expect(parseFasta('>H\nevqlv\nesggg')).toEqual({header:'H',sequence:'EVQLVESGGG'});expect(validateProteinSequence('EVQLZ*').invalidSymbols).toEqual(['*','Z'])});
  it('generates 19 substitutions at one position',()=>{const v=generateSingleSubstitutions('AS',[2],'Heavy');expect(v).toHaveLength(19);expect(v.some(x=>x.notation==='S2Y')).toBe(true)});
  it('simulated predictions are deterministic',()=>{expect(simulatePrediction('S52Y')).toEqual(simulatePrediction('S52Y'))});
  it('computes weighted score',()=>{expect(weightedScore({affinity:1,stability:1,developability:1,aggregationRisk:1,confidence:.8},{affinity:.45,stability:.25,developability:.2,aggregationRisk:.1})).toBeCloseTo(.8)});
  it('finds a simple pareto front',()=>{const make=(id:string,a:number,s:number)=>({id,notation:id,chain:'Heavy' as const,position:1,wildType:'A',mutant:'C',predictions:{affinity:a,stability:s,developability:.5,aggregationRisk:.5,confidence:.8}});expect(paretoFront([make('A',.9,.9),make('B',.8,.8),make('C',1,.6)],['affinity','stability']).map(v=>v.id)).toEqual(['A','C'])});
});
