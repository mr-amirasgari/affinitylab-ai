# AffinityLab AI Defense MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished static Next.js research prototype that demonstrates the full antibody design workflow on GitHub Pages without a backend, while keeping real client-side computations clearly separated from simulated prediction outputs.

**Architecture:** Use a static-exported Next.js App Router application with feature-scoped TypeScript modules. Scientific logic lives in pure functions (`sequence`, `mutation`, `ranking`, `pareto`, `optimization`) so it can be unit-tested independently from UI; project state is persisted in LocalStorage through a small repository abstraction; pages compose these modules into one prepared defense workflow. A browser-only molecular viewer is isolated behind a client component so the rest of the application remains static-export compatible.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui-style local components, Recharts, browser molecular viewer (NGL), Vitest, React Testing Library, Playwright, LocalStorage, GitHub Actions, GitHub Pages.

## Global Constraints

- No runtime backend, database, server route, private environment variable, GPU job, or paid hosting is allowed for the Defense MVP.
- Simulated affinity, stability, developability, aggregation-risk, confidence, benchmark, and example-validation values must always carry a visible `Demo Data`, `Simulated Prediction`, or `Example Result` label.
- Real client-side computation includes FASTA parsing, sequence validation/statistics, mutation enumeration, filtering/sorting, weighted ranking, Pareto-front calculation, project state, charts, and variant comparison.
- Initial mutation scope is single amino-acid substitutions only; multi-mutation combinations are excluded.
- One-click prepared project name: `HER2 Antibody Optimization — Demo`.
- Primary defense route: Dashboard → Demo Project → Antibody Analysis → Mutation Design → Predictions → Variant Ranking → Pareto Optimization → 3D Viewer → Experimental Validation.
- Desktop-first research UI, with usable responsive behavior on smaller screens.
- GitHub Pages static export must work from the repository subpath, not only from `/`.

---

## Planned File Structure

```text
affinitylab-ai/
├─ .github/workflows/deploy-pages.yml
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  ├─ analysis/page.tsx
│  ├─ mutation/page.tsx
│  ├─ predictions/page.tsx
│  ├─ ranking/page.tsx
│  ├─ pareto/page.tsx
│  ├─ structure/page.tsx
│  ├─ validation/page.tsx
│  └─ benchmark/page.tsx
├─ components/
│  ├─ app-shell.tsx
│  ├─ sidebar.tsx
│  ├─ topbar.tsx
│  ├─ status-badge.tsx
│  ├─ metric-card.tsx
│  ├─ workflow-strip.tsx
│  └─ ui/*
├─ features/
│  ├─ project/
│  │  ├─ types.ts
│  │  ├─ demo-project.ts
│  │  ├─ storage.ts
│  │  ├─ project-context.tsx
│  │  └─ storage.test.ts
│  ├─ sequence/
│  │  ├─ fasta.ts
│  │  ├─ stats.ts
│  │  ├─ cdr.ts
│  │  ├─ sequence-viewer.tsx
│  │  ├─ fasta.test.ts
│  │  └─ stats.test.ts
│  ├─ mutation/
│  │  ├─ generate.ts
│  │  ├─ mutation-table.tsx
│  │  └─ generate.test.ts
│  ├─ prediction/
│  │  ├─ simulated.ts
│  │  └─ prediction-table.tsx
│  ├─ ranking/
│  │  ├─ score.ts
│  │  ├─ weights-panel.tsx
│  │  └─ score.test.ts
│  ├─ pareto/
│  │  ├─ pareto.ts
│  │  ├─ pareto-chart.tsx
│  │  └─ pareto.test.ts
│  ├─ optimization/
│  │  ├─ rounds.ts
│  │  ├─ optimization-flow.tsx
│  │  └─ rounds.test.ts
│  ├─ structure/
│  │  └─ molecular-viewer.tsx
│  └─ validation/
│     ├─ validation-table.tsx
│     └─ validation-summary.tsx
├─ public/data/demo-complex.pdb
├─ tests/e2e/defense-flow.spec.ts
├─ next.config.ts
├─ vitest.config.ts
├─ playwright.config.ts
├─ package.json
└─ tsconfig.json
```

---

### Task 1: Static Next.js Foundation and Research Shell

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `app/layout.tsx`
- Create: `app/globals.css`
- Create: `components/app-shell.tsx`
- Create: `components/sidebar.tsx`
- Create: `components/topbar.tsx`
- Create: `components/status-badge.tsx`
- Create: `components/ui/button.tsx`
- Create: `components/ui/card.tsx`
- Create: `vitest.config.ts`

**Interfaces:**
- Produces: static-exportable Next.js app shell used by all later pages.
- Produces: `StatusBadge({ kind })` with `kind: 'demo' | 'simulated' | 'experimental' | 'validated' | 'example'`.

- [ ] **Step 1: Scaffold the Next.js TypeScript application and install UI/test dependencies**

Run from `/mnt/data/affinitylab-ai`. Because the repository already contains the approved design/plan documents, scaffold into a temporary directory and copy only the application files back:

```bash
rm -rf /tmp/affinitylab-scaffold
npx create-next-app@latest /tmp/affinitylab-scaffold --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm
rsync -a --exclude='.git' /tmp/affinitylab-scaffold/ ./
rm -rf /tmp/affinitylab-scaffold
npm install recharts lucide-react clsx tailwind-merge ngl
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @vitejs/plugin-react
```

Confirm that `docs/superpowers/specs/` and `docs/superpowers/plans/` still exist before continuing.

- [ ] **Step 2: Configure static export and repository-subpath support**

Create `next.config.ts`:

```ts
import type { NextConfig } from 'next';

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isPages = process.env.GITHUB_ACTIONS === 'true' && repo !== '';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: isPages ? `/${repo}` : '',
  assetPrefix: isPages ? `/${repo}/` : '',
};

export default nextConfig;
```

- [ ] **Step 3: Add the research shell and visual tokens**

Implement `AppShell`, `Sidebar`, and `Topbar` with the fixed navigation groups from the spec and a light white/neutral/teal visual language. Use CSS variables in `app/globals.css`; avoid hard-coded gradients or decorative effects that reduce scientific readability.

- [ ] **Step 4: Add semantic status badges**

Implement `components/status-badge.tsx` so every demo scientific value can be labeled through one reusable component:

```ts
export type StatusKind =
  | 'demo'
  | 'simulated'
  | 'experimental'
  | 'validated'
  | 'example';
```

Map each kind to explicit visible text, e.g. `simulated -> Simulated Prediction` and `example -> Example Result`.

- [ ] **Step 5: Verify the foundation**

Run:

```bash
npm run lint
npm run build
```

Expected: build succeeds and produces an `out/` directory without server-route errors.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json app components vitest.config.ts
 git commit -m "feat: scaffold static research app shell"
```

---

### Task 2: Project Model, Demo Fixture, and LocalStorage Repository

**Files:**
- Create: `features/project/types.ts`
- Create: `features/project/demo-project.ts`
- Create: `features/project/storage.ts`
- Create: `features/project/project-context.tsx`
- Create: `features/project/storage.test.ts`

**Interfaces:**
- Produces: `AntibodyProject`, `Variant`, `PredictionMetrics`, `ValidationRecord`, `CdrRange`, `RankingWeights` types.
- Produces: `loadProjects(storage?: Storage): AntibodyProject[]`.
- Produces: `saveProjects(projects: AntibodyProject[], storage?: Storage): void`.
- Produces: `cloneDemoProject(): AntibodyProject`.
- Produces: `ProjectProvider` and `useProject()` for page-level state.

- [ ] **Step 1: Write failing storage tests**

Create `features/project/storage.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { loadProjects, saveProjects } from './storage';
import { cloneDemoProject } from './demo-project';

class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get length() { return this.data.size; }
  clear() { this.data.clear(); }
  getItem(key: string) { return this.data.get(key) ?? null; }
  key(index: number) { return [...this.data.keys()][index] ?? null; }
  removeItem(key: string) { this.data.delete(key); }
  setItem(key: string, value: string) { this.data.set(key, value); }
}

describe('project storage', () => {
  it('round-trips projects', () => {
    const storage = new MemoryStorage();
    const project = cloneDemoProject();
    saveProjects([project], storage);
    expect(loadProjects(storage)[0].name).toBe('HER2 Antibody Optimization — Demo');
  });

  it('recovers from corrupted storage', () => {
    const storage = new MemoryStorage();
    storage.setItem('affinitylab.projects.v1', '{broken');
    expect(loadProjects(storage)).toEqual([]);
  });
});
```

- [ ] **Step 2: Run the test and verify failure**

```bash
npx vitest run features/project/storage.test.ts
```

Expected: FAIL because project modules do not exist.

- [ ] **Step 3: Define the complete project types**

In `types.ts`, define sequence fields, CDR ranges, generated variants, simulated predictions, ranking weights, Pareto flag, selected candidates, validation records, optimization round, structure metadata, and ISO timestamp strings. Keep prediction metrics normalized to `[0, 1]` for the MVP.

- [ ] **Step 4: Implement the deterministic demo fixture**

`cloneDemoProject()` must return a fresh deep copy each time so user edits never mutate the module-level fixture. Seed the demo project with heavy/light sequences, six pre-annotated CDR ranges, a target name `HER2`, structure metadata, initial ranking weights `{ affinity: 0.45, stability: 0.25, developability: 0.2, aggregationRisk: 0.1 }`, and an empty experimental-measurement state.

- [ ] **Step 5: Implement resilient LocalStorage access**

Use key `affinitylab.projects.v1`. Wrap reads/writes in `try/catch`; `loadProjects` returns `[]` on unavailable or corrupt storage instead of throwing.

- [ ] **Step 6: Implement `ProjectProvider`**

Expose:

```ts
{
  activeProject: AntibodyProject | null;
  projects: AntibodyProject[];
  openDemoProject(): void;
  createProject(input: { name: string; targetName: string }): void;
  updateActiveProject(updater: (project: AntibodyProject) => AntibodyProject): void;
}
```

Persist after every create/update action.

- [ ] **Step 7: Run tests**

```bash
npx vitest run features/project/storage.test.ts
```

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add features/project
 git commit -m "feat: add local project model and demo fixture"
```

---

### Task 3: FASTA Parsing, Validation, Statistics, and CDR Rendering

**Files:**
- Create: `features/sequence/fasta.ts`
- Create: `features/sequence/stats.ts`
- Create: `features/sequence/cdr.ts`
- Create: `features/sequence/sequence-viewer.tsx`
- Create: `features/sequence/fasta.test.ts`
- Create: `features/sequence/stats.test.ts`
- Create: `app/analysis/page.tsx`

**Interfaces:**
- Produces: `parseFasta(input: string): { header: string | null; sequence: string }`.
- Produces: `validateProteinSequence(sequence: string): { valid: boolean; invalidSymbols: string[] }`.
- Produces: `computeSequenceStats(sequence: string): SequenceStats`.
- Consumes: `CdrRange[]` from project types.

- [ ] **Step 1: Write failing FASTA tests**

```ts
import { describe, expect, it } from 'vitest';
import { parseFasta, validateProteinSequence } from './fasta';

describe('FASTA', () => {
  it('parses header and multiline sequence', () => {
    expect(parseFasta('>heavy\nEVQLV\nESGGG')).toEqual({
      header: 'heavy',
      sequence: 'EVQLVESGGG',
    });
  });

  it('normalizes lowercase and whitespace', () => {
    expect(parseFasta(' evq lv ')).toEqual({ header: null, sequence: 'EVQLV' });
  });

  it('reports invalid protein symbols', () => {
    expect(validateProteinSequence('EVQLZ*').invalidSymbols).toEqual(['*', 'Z']);
  });
});
```

- [ ] **Step 2: Run FASTA tests and verify failure**

```bash
npx vitest run features/sequence/fasta.test.ts
```

Expected: FAIL because the parser is absent.

- [ ] **Step 3: Implement parser and validation**

Accept the 20 canonical amino-acid symbols `ACDEFGHIKLMNPQRSTVWY`. Remove whitespace, uppercase sequence content, ignore only the first FASTA header line, and return invalid symbols sorted uniquely.

- [ ] **Step 4: Write and implement stats test**

Test length and amino-acid counts:

```ts
expect(computeSequenceStats('AACC')).toMatchObject({
  length: 4,
  counts: { A: 2, C: 2 },
});
```

Implement `computeSequenceStats` with length, residue counts, and percentages.

- [ ] **Step 5: Implement CDR rendering helper**

Convert 1-based inclusive CDR ranges to display spans and render a compact sequence viewer with highlighted CDR-H1/H2/H3/L1/L2/L3 regions. The initial demo uses pre-annotated fixture ranges; do not claim automatic CDR annotation.

- [ ] **Step 6: Build Antibody Analysis page**

Page requirements:
- heavy/light chain tabs
- FASTA textarea
- local `.fasta/.fa/.txt` file reader via `File.text()`
- sequence validation message
- length and residue statistics
- CDR visualization with `Demo Annotation` badge
- save sequence into active local project

Plain-language errors: empty sequence, malformed content, invalid symbols.

- [ ] **Step 7: Run unit/build verification**

```bash
npx vitest run features/sequence
npm run build
```

Expected: all tests pass; analysis page is statically exported.

- [ ] **Step 8: Commit**

```bash
git add features/sequence app/analysis
 git commit -m "feat: add client-side antibody sequence analysis"
```

---

### Task 4: Single-Substitution Mutation Generator and Mutation Design Page

**Files:**
- Create: `features/mutation/generate.ts`
- Create: `features/mutation/generate.test.ts`
- Create: `features/mutation/mutation-table.tsx`
- Create: `app/mutation/page.tsx`

**Interfaces:**
- Produces: `generateSingleSubstitutions(sequence: string, positions: number[]): MutationCandidate[]`.
- `MutationCandidate` contains `{ id, position, wildType, mutant, notation }`.
- Consumes active project sequence and CDR ranges.

- [ ] **Step 1: Write failing mutation tests**

```ts
import { describe, expect, it } from 'vitest';
import { generateSingleSubstitutions } from './generate';

describe('single substitutions', () => {
  it('creates 19 substitutions for one canonical residue', () => {
    const result = generateSingleSubstitutions('AS', [2]);
    expect(result).toHaveLength(19);
    expect(result.some((m) => m.notation === 'S2S')).toBe(false);
    expect(result.some((m) => m.notation === 'S2Y')).toBe(true);
  });

  it('rejects out-of-range positions', () => {
    expect(() => generateSingleSubstitutions('AS', [3])).toThrow('Position 3 is outside the sequence');
  });
});
```

- [ ] **Step 2: Run test and verify failure**

```bash
npx vitest run features/mutation/generate.test.ts
```

- [ ] **Step 3: Implement minimal deterministic generator**

Use the same canonical amino-acid alphabet as the FASTA validator, treat positions as 1-based, exclude the wild-type amino acid, and sort by position then mutant symbol.

- [ ] **Step 4: Build mutation scope UI**

Support:
- `CDR only`: preselect positions from fixture CDR ranges
- `Selected residues`: user enters/clicks residue positions
- chain choice: Heavy or Light

If no position is selected, show `Select at least one residue before generating variants.` and do not modify project state.

- [ ] **Step 5: Build searchable/sortable mutation table**

Columns: checkbox, notation, chain, position, WT, mutant, CDR label. Add search and selection count. Persist selected generated variants to the active project.

- [ ] **Step 6: Verify**

```bash
npx vitest run features/mutation
npm run build
```

- [ ] **Step 7: Commit**

```bash
git add features/mutation app/mutation
 git commit -m "feat: add mutation generation workflow"
```

---

### Task 5: Deterministic Simulated Prediction Engine and Predictions Page

**Files:**
- Create: `features/prediction/simulated.ts`
- Create: `features/prediction/simulated.test.ts`
- Create: `features/prediction/prediction-table.tsx`
- Create: `app/predictions/page.tsx`

**Interfaces:**
- Produces: `simulatePrediction(variantNotation: string): PredictionMetrics`.
- Produces: `attachSimulatedPredictions(variants: Variant[]): Variant[]`.
- Prediction metrics are normalized `[0,1]` and deterministic for the same notation.

- [ ] **Step 1: Write deterministic prediction tests**

```ts
import { describe, expect, it } from 'vitest';
import { simulatePrediction } from './simulated';

describe('simulated predictions', () => {
  it('is deterministic', () => {
    expect(simulatePrediction('S52Y')).toEqual(simulatePrediction('S52Y'));
  });

  it('keeps every metric between zero and one', () => {
    for (const value of Object.values(simulatePrediction('S52Y'))) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(1);
    }
  });
});
```

- [ ] **Step 2: Implement deterministic demo scoring**

Use a small string hash seeded by variant notation, then map independent hash slices to affinity, stability, developability, aggregation risk, and confidence. Do not use `Math.random()` because the defense must reproduce the same output every reload.

- [ ] **Step 3: Build Predictions page**

Display a prominent `Simulated Prediction` badge above the table and a sentence stating that values are prototype data, not experimental measurements. Table columns: variant, affinity, stability, developability, aggregation risk, confidence.

- [ ] **Step 4: Add candidate comparison panel**

Allow selecting up to four variants and compare their metrics with a Recharts radar or grouped bar chart. The chart must inherit the same simulated-data label.

- [ ] **Step 5: Verify and commit**

```bash
npx vitest run features/prediction
npm run build
git add features/prediction app/predictions
 git commit -m "feat: add deterministic simulated predictions"
```

---

### Task 6: Weighted Multi-Objective Ranking

**Files:**
- Create: `features/ranking/score.ts`
- Create: `features/ranking/score.test.ts`
- Create: `features/ranking/weights-panel.tsx`
- Create: `app/ranking/page.tsx`

**Interfaces:**
- Produces: `weightedScore(metrics: PredictionMetrics, weights: RankingWeights): number`.
- Produces: `rankVariants(variants: Variant[], weights: RankingWeights): Variant[]`.
- Score formula: `affinity*wA + stability*wS + developability*wD - aggregationRisk*wR`.

- [ ] **Step 1: Write failing ranking tests**

```ts
import { describe, expect, it } from 'vitest';
import { weightedScore } from './score';

describe('weighted score', () => {
  it('rewards affinity/stability/developability and penalizes aggregation', () => {
    const score = weightedScore(
      { affinity: 1, stability: 1, developability: 1, aggregationRisk: 1, confidence: 0.8 },
      { affinity: 0.45, stability: 0.25, developability: 0.2, aggregationRisk: 0.1 },
    );
    expect(score).toBeCloseTo(0.8, 8);
  });
});
```

- [ ] **Step 2: Implement ranking as pure functions**

Do not mutate the incoming array. Break ties by higher confidence and then notation alphabetically so ranking is deterministic.

- [ ] **Step 3: Build interactive weights panel**

Use four sliders. Show current weight percentage beside each objective and a total indicator. Normalize the four positive weights before scoring so users can adjust freely without needing an exact sum of 1.0.

- [ ] **Step 4: Build ranking page**

Display rank, variant, individual metrics, weighted score, confidence, and selection checkbox. Changing a slider must update the rank client-side immediately.

- [ ] **Step 5: Verify and commit**

```bash
npx vitest run features/ranking
npm run build
git add features/ranking app/ranking
 git commit -m "feat: add interactive multi-objective ranking"
```

---

### Task 7: Pareto Front Calculation and Interactive Optimization Chart

**Files:**
- Create: `features/pareto/pareto.ts`
- Create: `features/pareto/pareto.test.ts`
- Create: `features/pareto/pareto-chart.tsx`
- Create: `app/pareto/page.tsx`

**Interfaces:**
- Produces: `isDominated(candidate, others, objectives): boolean`.
- Produces: `paretoFront(variants, objectives): Variant[]`.
- Supports objective direction: maximize affinity/stability/developability/confidence, minimize aggregation risk.

- [ ] **Step 1: Write failing dominance tests**

```ts
import { describe, expect, it } from 'vitest';
import { paretoFront } from './pareto';

const v = (notation: string, affinity: number, stability: number) => ({
  id: notation,
  notation,
  predictions: {
    affinity,
    stability,
    developability: 0.5,
    aggregationRisk: 0.5,
    confidence: 0.8,
  },
});

describe('Pareto front', () => {
  it('removes a candidate dominated in both maximized objectives', () => {
    const front = paretoFront(
      [v('A', 0.9, 0.9), v('B', 0.8, 0.8), v('C', 1.0, 0.6)] as never,
      ['affinity', 'stability'],
    );
    expect(front.map((x) => x.notation)).toEqual(['A', 'C']);
  });
});
```

- [ ] **Step 2: Implement generic objective-direction logic**

Treat a variant as dominating another when it is no worse on all selected objectives and strictly better on at least one, respecting minimize/maximize direction.

- [ ] **Step 3: Build Pareto chart**

Use Recharts `ScatterChart`. Controls:
- x objective dropdown
- y objective dropdown
- `Show labels` toggle
- `Pareto only` toggle
- click point to inspect variant details

Visually differentiate Pareto candidates from dominated candidates without hiding the simulated-data status.

- [ ] **Step 4: Persist Pareto flags and selected candidates**

When the user chooses candidates for the next round, store their ids on the active project. The Pareto calculation remains independent of weighted rank.

- [ ] **Step 5: Verify and commit**

```bash
npx vitest run features/pareto
npm run build
git add features/pareto app/pareto
 git commit -m "feat: add client-side pareto optimization"
```

---

### Task 8: Dashboard and One-Click Defense Demo Flow

**Files:**
- Create/Modify: `app/page.tsx`
- Create: `components/metric-card.tsx`
- Create: `components/workflow-strip.tsx`

**Interfaces:**
- Consumes `ProjectProvider`, active project metrics, Pareto flags, and validation records.
- Produces one-click `Open Demo Project` defense entry.

- [ ] **Step 1: Build the dashboard hero exactly from the spec**

Title:

```text
AI-Driven Virtual Antibody Affinity Maturation
```

Supporting text:

```text
Design, prioritize and explore promising antibody variants using an AI-guided multi-objective workflow.
```

- [ ] **Step 2: Add the four primary metric cards**

Cards: Active Project, Generated Variants, Pareto Candidates, Validation Status. Values derive from active local project state, not hard-coded page text.

- [ ] **Step 3: Add workflow strip**

Render `Sequence → Design → Predict → Optimize → Validate`, with the current stage highlighted from project progress.

- [ ] **Step 4: Add one-click prepared demo project**

`Open Demo Project` calls `openDemoProject()` and routes to `/analysis`. Add a visible `Demo Project` badge beside `HER2 Antibody Optimization — Demo`.

- [ ] **Step 5: Add lightweight local project creation**

Create name + target fields. Reject an empty project name and duplicate name in the current LocalStorage project list. No authentication or server persistence.

- [ ] **Step 6: Verify and commit**

```bash
npm run lint
npm run build
git add app/page.tsx components/metric-card.tsx components/workflow-strip.tsx
 git commit -m "feat: add defense-ready project dashboard"
```

---

### Task 9: Deterministic Optimization Rounds Visualization

**Files:**
- Create: `features/optimization/rounds.ts`
- Create: `features/optimization/rounds.test.ts`
- Create: `features/optimization/optimization-flow.tsx`
- Modify: `app/pareto/page.tsx`

**Interfaces:**
- Produces: `buildOptimizationRound(input: Variant[], round: number): OptimizationRound`.
- Produces stage counts: generated, predicted, filtered, Pareto, selected.

- [ ] **Step 1: Write deterministic round test**

Verify same variants and round number produce the same stage counts and that each stage never increases candidate count after `generated`.

- [ ] **Step 2: Implement round builder**

Derive counts from actual current variants and selected Pareto candidates; where the demo needs a later-round population, use deterministic variant ids rather than random values. Label the block `Demo Optimization Workflow`.

- [ ] **Step 3: Build the visual flow**

Render:

```text
Wild Type → Generated → Predicted → Filtered → Pareto → Selected → Next Round
```

with counts and a `Run Next Demo Round` action. Do not use fake timers that imply a remote AI job; a short client-side transition is acceptable but the text must remain `Demo`.

- [ ] **Step 4: Verify and commit**

```bash
npx vitest run features/optimization
npm run build
git add features/optimization app/pareto/page.tsx
 git commit -m "feat: visualize deterministic optimization rounds"
```

---

### Task 10: Browser-Only 3D Structure Viewer

**Files:**
- Create: `features/structure/molecular-viewer.tsx`
- Create: `app/structure/page.tsx`
- Create: `public/data/demo-complex.pdb`

**Interfaces:**
- Produces: `<MolecularViewer structureUrl selectedResidue />`.
- `selectedResidue` shape: `{ chain: string; position: number } | null`.

- [ ] **Step 1: Add the prepared HER2/Herceptin structure asset**

Use RCSB PDB entry `1N8Z` (human HER2 extracellular domain complexed with Herceptin Fab). Download the PDB coordinate file during implementation and store it locally as `public/data/demo-complex.pdb`; do not fetch it from the internet at runtime. Record `PDB 1N8Z`, the original structure authors, and `RCSB PDB / CC0 1.0` attribution in `README.md`. For viewer selections, use chain `A` as Fab light chain, chain `B` as Fab heavy chain, and chain `C` as HER2 antigen.

- [ ] **Step 2: Implement browser-only NGL viewer**

In a `'use client'` component, create an NGL `Stage` inside `useEffect`, load the static PDB URL, add cartoon representations for the prepared antibody/antigen selections, call `autoView()`, and dispose the stage on unmount.

- [ ] **Step 3: Implement structure controls**

Controls: Antibody visible, Antigen visible, CDR visible, Mutation highlight, Reset view. If a requested residue cannot be mapped, show `Residue mapping is unavailable for this variant in the demo structure.` rather than failing.

- [ ] **Step 4: Connect variant selection**

Read selected candidate from project state and highlight the corresponding prepared structure residue when mapping exists. Clearly identify the structure as a prepared demo structure.

- [ ] **Step 5: Verify static build**

```bash
npm run build
```

Expected: no `window is not defined` or server-rendering errors from NGL.

- [ ] **Step 6: Commit**

```bash
git add features/structure app/structure public/data/demo-complex.pdb
 git commit -m "feat: add static molecular structure viewer"
```

---

### Task 11: Experimental Validation and Benchmark Research Shells

**Files:**
- Create: `features/validation/validation-table.tsx`
- Create: `features/validation/validation-summary.tsx`
- Create: `app/validation/page.tsx`
- Create: `app/benchmark/page.tsx`

**Interfaces:**
- Consumes `ValidationRecord[]` from active project.
- Validation states: `predicted | experimental | validated`.

- [ ] **Step 1: Build validation table**

Columns: variant, prediction status, predicted metrics, experimental affinity input, experimental notes, validation status. User-entered measurements are stored locally and labeled `Experimental — User Entered`; fixture-only demonstration rows are labeled `Example Result`.

- [ ] **Step 2: Implement validation status transitions**

Rules:
- prediction only → `Predicted`
- user has entered an experimental value → `Experimental`
- user explicitly marks comparison complete → `Validated`

Never auto-label simulated fixture values as experimental.

- [ ] **Step 3: Add validation summary**

Show counts such as `0 / 10 experimentally validated` derived from current records.

- [ ] **Step 4: Build benchmark roadmap page**

Create sections for Pearson, Spearman, RMSE, MAE, Top-K enrichment, and ablation. Before real research data, every displayed metric card/chart must carry `Example Result`; include explanatory copy that the page is the planned evaluation framework.

- [ ] **Step 5: Verify and commit**

```bash
npm run build
git add features/validation app/validation app/benchmark
 git commit -m "feat: add validation and benchmark research views"
```

---

### Task 12: Primary Defense E2E Flow and Error-State Smoke Coverage

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/defense-flow.spec.ts`
- Modify: `package.json`

**Interfaces:**
- Tests the public interaction contract rather than internal module details.

- [ ] **Step 1: Install and configure Playwright**

```bash
npm install -D @playwright/test
npx playwright install chromium
```

Add scripts:

```json
{
  "test": "vitest run",
  "test:e2e": "playwright test",
  "test:all": "npm run test && npm run test:e2e"
}
```

Configure Playwright webServer to use `npm run dev` locally.

- [ ] **Step 2: Write defense-route smoke test**

`tests/e2e/defense-flow.spec.ts` must:
1. open Dashboard
2. click `Open Demo Project`
3. verify Antibody Analysis page and demo annotation label
4. navigate to Mutation Design and generate variants
5. navigate to Predictions and verify `Simulated Prediction`
6. navigate to Ranking and verify ranked candidates
7. navigate to Pareto Optimization and verify chart/pareto count
8. navigate to 3D Viewer and verify viewer container
9. navigate to Experimental Validation and verify predicted/experimental/validated distinction

- [ ] **Step 3: Add error-state smoke assertions**

Cover at least:
- empty sequence submission
- invalid amino-acid symbol
- mutation generation with no positions
- corrupted LocalStorage does not crash Dashboard

- [ ] **Step 4: Run complete verification**

```bash
npm run test
npm run lint
npm run build
npm run test:e2e
```

Expected: all commands pass.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json playwright.config.ts tests
 git commit -m "test: cover primary defense workflow"
```

---

### Task 13: GitHub Pages Deployment Workflow and Final Defense Polish

**Files:**
- Create: `.github/workflows/deploy-pages.yml`
- Modify: `app/globals.css`
- Modify: navigation/page components only where needed for responsive polish
- Create: `README.md`

**Interfaces:**
- Produces a static artifact from `out/` and deploys it to GitHub Pages on pushes to `main`.

- [ ] **Step 1: Add Pages deployment workflow**

Use GitHub Actions steps to checkout, setup Node, `npm ci`, `npm run test`, `npm run build`, upload `out/` with the Pages artifact action, and deploy with the Pages deploy action. Grant only required `pages: write` and `id-token: write` permissions.

- [ ] **Step 2: Add README defense instructions**

Document:
- no backend is required
- local run: `npm install && npm run dev`
- production verification: `npm run test && npm run build`
- GitHub Pages deployment through Actions
- scientific honesty statement distinguishing real client-side calculations from simulated predictions

- [ ] **Step 3: Perform responsive/defense polish**

Verify at desktop presentation width and one mobile viewport:
- sidebar remains readable
- tables horizontally scroll rather than break layout
- chart cards do not overflow
- all demo/simulated labels remain visible
- primary action sequence is obvious

- [ ] **Step 4: Run final verification**

```bash
npm run test
npm run lint
npm run build
npm run test:e2e
git status --short
```

Expected: tests/lint/build/e2e pass and only intentional documentation or deployment files remain unstaged before final commit.

- [ ] **Step 5: Commit**

```bash
git add .github README.md app components features public tests package.json package-lock.json next.config.ts
 git commit -m "chore: prepare affinitylab defense deployment"
```

---

## Completion Gate

Before claiming the Defense MVP complete, verify all of the following from a clean checkout:

```bash
npm ci
npm run test
npm run lint
npm run build
npm run test:e2e
```

Then manually run the exact defense route once from Dashboard through Experimental Validation and confirm:

- the prepared demo project opens in one click;
- FASTA parsing, mutation generation, weighted ranking, and Pareto calculation are genuine browser computations;
- every non-real scientific score is visibly labeled as simulated/example data;
- no page requires a backend or secret;
- the prepared 3D structure loads from the static site itself;
- the exported `out/` application works under the GitHub repository subpath.
