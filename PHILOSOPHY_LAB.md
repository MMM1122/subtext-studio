# Philosophy Lab — *The Architecture of Thought*

*思想的建筑：解构、冲突与重建 · Deconstruction, Conflict, and Reconstruction.*

An intellectual research environment at `/philosophy`, integrating philosophy, literature, cognitive science, mathematical modelling and decision-making. Every module asks you to examine, compare, challenge and rebuild — no module hands you a verdict. The whole lab is available in **English and 简体中文** (toggle in the header).
Open **Philosophy Lab** from the manuscript library or visit `/philosophy`. Choose **English** or **简体中文** in the header.

Start with a portrait and its question, or use **Search library** to jump to a passage in either language. On a phone, open the navigation menu to move between tools. In the comparison matrix, tap the framework and dimension counts to change your selection, then tap a row heading to read the selected perspectives together.

In the thought network, search and press Enter to move between matches. To connect ideas, drag between handles or select a node, choose a destination under **Connect to**, and press **Connect**. You can edit the relationship and its basis in the panel.

## Navigation (12 sections)

| Section | Route | What you can do |
| --- | --- | --- |
| **Overview** | `/philosophy` | The cycle *existing → exposure → conflict → deconstruction → reflection → reconstruction*, and a map of every module. |
| **Philosophy Library** | `/philosophy/library` | Six frameworks (Schopenhauer, Nietzsche, Thoreau, Camus, Rand, Maugham). Each has a central question, original-text guide, historical context, concepts, assumptions, argument structures, views, internal tensions, counterarguments, criticisms, misunderstandings, modern applications, open questions and references. Every section has an auto-saving **My annotation** box. Bilingual full-text search. |
| **Comparative Philosophy** | `/philosophy/matrix` | Any combination of 1–6 frameworks × 20 dimensions (meaning, suffering, desire, happiness, peacefulness, freedom, autonomy, rationality, interest, creativity, growth, individualism, wealth, conformity, responsibility, solitude, uncertainty, death, achievement, society). Qualitative cells labelled *argued in text* / *interpretive* / *character* — never scores. An editable **My Philosophy** column with agree / disagree / question / revise stance; a focus panel with basis explanation and related passages. |
| **Thought Network** | `/philosophy/network` | React Flow graph with 11 node types (philosopher, book, concept, argument, question, personal belief, assumption, counterargument, paper, model, experience) and 8 analytical edge types (agreement, contradiction, complementarity, influence, similarity, criticism, causation, empirical support). Seeded with six documented/interpretive tensions. Solid = documented, dashed = interpretive, dotted = yours. |
| **Debate Studio** | `/philosophy/debate` | Ten questions; one or more frameworks. Ten steps: position, definitions, assumptions, supporting argument, counterargument, rebuttal, limitations, unresolved questions, **my position**, personal reflection. |
| **Cognitive Reconstruction** | `/philosophy/reconstruction` (+ `/schema`) | Reorderable timeline (now including books, experiences and interpretations); structured reflections with saved versions; younger-self / present-self comparison. **Cognitive schema** view: your beliefs placed on the six-stage pipeline, supports / depends / conflicts links, "what if this changed?" highlighting, detected tensions, before/after and influence mapping. |
| **Construction of Suffering** | `/philosophy/suffering` | GM III §28 analysis (paraphrased, public-domain source linked); **Challenging Nietzsche's premise** — your 8 propositions, each with counterexample, alternative and possible test; distinctions. Sub-pages: **Concept Lab** (23 concepts, general / physical / psychological / social perspectives, your own definitions), **Causal architecture** (6-layer editable graph, hypothesis / evidence / mine), **2×2 matrices** (A–D, illustrative placements), **Temporal lab** (illustrative time-courses), **Counterfactual lab**, **Comparative table** (10 questions × 6 frameworks + My Philosophy). |
| **Mathematical Modeling** | `/philosophy/modeling` (+ `/decision`, `/marr`) | Suffering / enjoyment / willingness (S/J/W) under linear, nonlinear, interaction, threshold and Bayesian models, written in KaTeX with assumptions, predictions, limitations and counterexamples; sliders, sensitivity analysis, parameter sweeps and synthetic agents. Decision utility U(a). Marr's three levels with evidence vs hypothesis labels. **All coefficients are illustrative; all data is synthetic.** |
| **Research Lab** | `/philosophy/research` (+ `/design`) | RQ1–RQ10 seeded; create, edit, prioritise (1–5), set status, link to concepts / sources / models / propositions. **Experimental Design Studio**: six design types, 2×2 groups, DVs, confounders, hypotheses with statuses, and synthetic data analysed with OLS — labelled synthetic. |
| **Literature** | `/philosophy/literature` (+ `/philosophy`) | 16 cognitive-science / philosophy sources with a verification label each, plus the original primary texts and interpretations list. |
| **Decision Sandbox** | `/philosophy/sandbox` | Seven templates; fields for interest, autonomy, harm, short- and long-term effects and the counterfactual; six framework readings, no winner. |
| **My Philosophy** | `/philosophy/my-philosophy` (+ `/beliefs`, `/meta`) | Propositions 001–006 (your own, verbatim) and any new ones: 11 analysis fields, 7 statuses with history, links, saved versions and an evolution chart. The earlier belief builder lives at `/beliefs`; the **Meta-Reasoning Lab** at `/meta`. |

Old URLs `/philosophy/builder` and `/philosophy/sources` redirect to their new homes.

## Content principles

- **Original summaries only.** No quotations are reproduced; copyrighted books are summarised, not reproduced. GM III §28 is paraphrased; the public-domain translation is linked (Gutenberg #52319).
- **No fabricated sources.** Each literature entry says either "Bibliographic details checked online, 2026-12-13" or "Standard citation; not re-checked".
- **Labels everywhere**: illustrative / hypothetical / synthetic / conceptual / your own / generated. Generated starter analysis is marked. There are no AI-analysis buttons; nothing calls a network API.
- **Reflective categories are not clinical diagnoses.** The lab never infers the causes of past experiences.
- Your propositions are stored as written; the lab does not claim research originality on your behalf.

## Data and migration

IndexedDB database `subtext-philosophy`, schema **v2**. v2 only adds tables (`notes`, `docs`, `propositions`, `questions`, `definitions`, `snapshots`, `experiments`, `beliefLinks`), so v1 data upgrades in place. New seed network nodes are added once to existing graphs (flag `networkSeededV2`) without touching your edits. JSON import accepts both v1 and v2 files.

## Known limitations

- Some Chinese text in literature detail fields is partial.
- Causal-graph and 2×2 placements come from illustrative formulas, not empirical estimates; the Bayesian model is a simple normal–normal update.
- The cognitive schema view is a custom SVG/list view, not a React Flow canvas; the experiment causal diagram is basic.
- Debate texts for *purpose* and *independence vs relationships* are reused under reworded questions.
- No earlier "Meaning of Suffering" module existed in the repository, so the Suffering module was built new rather than extended.

## Privacy

All personal content stays in this browser's IndexedDB database `subtext-philosophy`, separate from manuscripts and project backups. The lab requires no account, server database or paid API. Open **Export** in the lab header to download Markdown notes or a JSON backup. When importing JSON, choose *Merge* to keep other records or *Replace* to clear the current lab first. The demo contains no autobiographical information.
