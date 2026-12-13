# The Architecture of Thought

*Deconstruction, Conflict, and Reconstruction*
思想的建筑：解构、冲突与重建

This report covers the bilingual research extension to Subtext Studio. Open **Philosophy Lab** from the manuscript library. The original writing and character tools remain on their existing routes.

## Try an investigation

1. Open [The Construction of Suffering](https://subtext-studio-ebon.vercel.app/philosophy/suffering). Read the interpretation of Nietzsche’s Third Essay, §28. Open one of the eight challenges and write a counterexample.
2. Under **Definitions**, search for effort, revise the working definition and follow its background reading. Record which observation could distinguish high effort from distress.
3. Under **Matrices**, compare both solvers of the same proof. Hold difficulty constant and change interest. Switch to enjoyment × suffering. These are independent reports. Record a competing explanation for the placement.
4. Follow **Use these inputs in a model**. Compare the linear model with an interaction, change the horizontal axis, and inspect the equations and table. The curves show consequences of the chosen assumptions. They cannot validate them.
5. In **Research Design**, select or create a question and choose **Use this question in the study**. Record a prediction, a falsifier and a manipulation check. In **Synthetic data**, adjust the interaction, inspect the fitted group means and download the artificial data.
6. In **My Philosophy → Propositions**, examine P003. Link the study, save a version, then write a revision and compare both. Private notes and revisions remain in this browser.

## Implemented scope and files

Paths below are relative to the repository root. The [lab guide](PHILOSOPHY_LAB.md) covers existing workflows.

| Area | Changes | Files |
| --- | --- | --- |
| Routes and UI | Twelve destinations, bilingual section navigation, responsive layouts, light and dark palettes | `src/app/philosophy/{layout.tsx,research.css}`, `{suffering,modeling,research}/page.tsx` under that route, `PhilosophyShell.tsx`, `Overview.tsx`, `research/Shared.tsx` |
| Reading and comparison | Six frameworks with annotations, added Genealogy reading, 20 dimensions, editable personal column, individual responses and 10 debate topics with eight stages | `Library.tsx`, `Matrix.tsx`, `Debate.tsx`, `Sources.tsx`, `research/Papers.tsx` |
| Thought and reflection | Eleven node types, eight analytical relationships plus structural links, six tensions, private timeline, versions and editable schema | `ThoughtNetwork.tsx`, `Reconstruction.tsx`, `research/Map.tsx` |
| Research topic | Eight challenges, 23 concepts, 32 initial variables, feedback, four matrices, seven temporal series, paired scenarios and ten questions across six readings | `research/Suffering.tsx`, `research/Simulation.tsx`, `research/Map.tsx` |
| Models and experiments | Six model families, sensitivity plots, utility components, Marr’s levels, ten initial research questions, five design templates and synthetic factorial analysis | `research/Modeling.tsx`, `research/Research.tsx`, `research/Notebook.tsx` |
| Personal decisions and beliefs | Seven optional decision templates, action counterfactuals, six supplied propositions, seven statuses, versions, links and meta-reasoning | `Sandbox.tsx`, `Builder.tsx`, `research/Notebook.tsx` |
| Content and logic | Bilingual material, domain vocabulary, qualitative export and deterministic computations | `src/features/philosophy/{types,i18n,logic}.ts`, `content/{debates,frameworks/nietzsche,lenses,matrix,sources}.ts`, `research/{concepts,debates,math,papers,problems,readings}.ts` |
| Persistence | Upgrade, transactional edits and snapshots, JSON import/export and Markdown notes | `src/lib/philosophy/{db,repo,export,research}.ts` |
| Verification and documentation | Browser and database coverage, guides and report | `src/tests/{philosophy,research}.test.ts`, `e2e/{philosophy,research}.py`, `README.md`, `TESTING.md`, `PHILOSOPHY_LAB.md`, `RESEARCH_LAB.md` |

Component paths in the table start at `src/components/philosophy/`. The branch also carries the browser favicon from the prior UI release. There are no new dependencies, secrets or server endpoints.

## Data migration and privacy

Dexie opens `subtext-philosophy` at version 2 and adds a `research` table keyed by ID with an update-time index. The version 1 tables and graph initialization marker remain in place. Manuscript storage is unchanged. Curated texts and examples ship with the code. They create no autobiographical records. Private edits, parameters, connections and explicit snapshots live in IndexedDB on the current origin.

**Export → JSON** includes the new records. Version 1 files import with an empty research collection. **Merge** replaces matching records by ID and retains unrelated records. **Replace** clears all local lab records first, including newer research notes when restoring an older backup. Validation happens before the import transaction. Markdown is a reading copy and includes research field identifiers. Use JSON for recovery. Exported files contain private material. Keep them somewhere private. Clearing browser data can remove the only local copy. Preview and production domains have separate storage.

## Source verification

The [literature notebook](https://subtext-studio-ebon.vercel.app/philosophy/sources#papers) has 16 profiles. Bibliography and scope were checked against primary material, academic entries, publisher records and abstracts as available. The summaries, questions, possible objections and applications are original editorial interpretations. Abstract-level review does not establish a replication or independent validation of findings.

| Topic | Records used |
| --- | --- |
| Historical starting point | [Nietzsche, Third Essay §28, Samuel translation](https://www.gutenberg.org/ebooks/52319) |
| Motivation and mental effort | [Inzlicht, Shenhav & Olivola](https://pubmed.ncbi.nlm.nih.gov/29477776/), [Ryan & Deci](https://pubmed.ncbi.nlm.nih.gov/11392867/), [Shenhav et al.](https://pubmed.ncbi.nlm.nih.gov/28375769/) |
| Interest, curiosity and flow | [Hidi & Renninger](https://doi.org/10.1207/s15326985ep4102_4), [Loewenstein](https://www.cmu.edu/dietrich/sds/docs/loewenstein/PsychofCuriosity.pdf), [Csikszentmihalyi](https://doi.org/10.1007/978-94-017-9088-8), [Gottlieb et al.](https://pubmed.ncbi.nlm.nih.gov/24126129/) |
| Appraisal, pain and load | [Jamieson et al.](https://pubmed.ncbi.nlm.nih.gov/20161454/), [Noe-Steinmüller et al.](https://pubmed.ncbi.nlm.nih.gov/38452202/), [Sweller, van Merriënboer & Paas](https://doi.org/10.1007/s10648-019-09465-5) |
| Levels of explanation | [Marr, Vision](https://mitpress.mit.edu/9780262514620/vision/) |
| Stanford Encyclopedia of Philosophy | [Schopenhauer](https://plato.stanford.edu/entries/schopenhauer/), [Nietzsche](https://plato.stanford.edu/entries/nietzsche/), [Thoreau](https://plato.stanford.edu/entries/thoreau/), [Camus](https://plato.stanford.edu/entries/camus/) |

The existing reading catalogue retains distinctions among primary texts, criticism, scholarship and author-affiliated sources. Character viewpoints and interpretive extensions are identified in the lab. The supplied propositions are open to challenge and have no assigned empirical confidence.

## Checks

ESLint, TypeScript, 46 Vitest tests and the Next.js production build passed. A local production server passed 21 writing checks, 30 existing lab checks and the [research workflow](e2e/research.py), including export, import, reload, scenario sharing and eleven phone-width sections in Chinese dark mode. See [testing instructions](TESTING.md). The migration test uses a synthetic version 1 database. Browser tests use isolated Chrome profiles.

## Limitations and remaining work

- The model explorer has editable parameters in fixed families. The causal diagrams support independent hypotheses and feedback. Editing a graph does not compile a new equation. A future equation editor would need validation and explicit mapping of variables to paths.
- Only the balanced 2 × 2 example generates data and fits a regression. The other designs provide editable plans. The Bayesian examples use assumed odds or an approximate normal update. Real participant collection, statistical inference on imported datasets and model validation remain outside the MVP.
- A schema warning checks user-marked conflicts against support paths. It cannot infer contradictions from prose, mental states or causal truth. Debate responses are curated reconstructions. Additional topic-specific objections and deeper profiles for the older book catalogue would extend the coverage.
- Version comparisons use explicit snapshots. Some comparison and export fields retain internal keys. The diagram and simulator are shared within each workspace, while experiment plans are stored by question. Per-study diagrams, localized export labels and broader browser and assistive-technology testing remain follow-up work.
- Personal data is local to one browser and origin. There is no account synchronization, automatic cloud backup or new AI service.
