# AffinityLab AI — Defense MVP

Static, browser-only prototype for **AI-Driven Virtual Antibody Affinity Maturation**. It is designed for an initial academic defense and intentionally separates real client-side computation from simulated scientific predictions.

## What is real in this MVP

- FASTA parsing and canonical amino-acid validation
- sequence statistics
- prepared CDR highlighting
- single-substitution mutation enumeration
- deterministic client-side ranking
- weighted multi-objective score calculation
- Pareto-front calculation
- local project state using LocalStorage
- interactive static 3D demo rendering

## What is simulated / example data

Affinity, stability, developability, aggregation risk, confidence, benchmark cards, and any fixture-only validation values are explicitly labeled **Simulated Prediction**, **Demo Data**, or **Example Result**. They must not be presented as experimental findings.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Test and build

```bash
npm test
npm run build
```

The static export is written to `out/` and requires no backend.

## GitHub Pages

1. Push this project to a GitHub repository.
2. Open **Settings → Pages**.
3. Set Source to **GitHub Actions**.
4. Push to `main` or `master`.

The included workflow builds the static Next.js export and deploys `out/`. `next.config.ts` automatically uses the repository name as `basePath` during GitHub Actions builds.

## Suggested defense route

Dashboard → Open Demo Project → Antibody Analysis → Mutation Design → Predictions → Variant Ranking → Pareto Optimization → 3D Viewer → Experimental Validation → Benchmark.

## 3D demo note

`public/data/demo-complex.pdb` contains synthetic illustrative Cα coordinates made only for the interface demonstration. It is **not** an experimental or predicted antibody structure. For the research version, replace this prepared demo asset with a properly attributed experimental or predicted structure and an explicit residue mapping layer.

## Backend roadmap

The research version can later replace the simulated prediction module with FastAPI + asynchronous model jobs + persistent storage without redesigning the UI workflow.

## UI redesign

The defense MVP uses a shadcn-inspired research workspace: semantic light/dark design tokens, a collapsible sidebar, responsive mobile drawer, breadcrumb topbar, compact cards/tables, and restrained biotech accents. It intentionally avoids a heavy UI dependency so the static GitHub Pages build stays simple.
