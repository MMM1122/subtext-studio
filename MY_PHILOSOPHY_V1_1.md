# My Philosophy V1.1

**Rational Individualism: Autonomous Exploration, Ethical Responsibility, and Peaceful Striving**

**理性个人主义：自主探索、伦理责任与平静进取**

This is an evolving personal framework. [Open the new home](https://subtext-studio-ebon.vercel.app/philosophy/builder) to explore nine principles and their connections. The original belief editor is under **Build**.

## Influences and positions

The [personal influence map](https://subtext-studio-ebon.vercel.app/philosophy/builder#influences) uses the same six records as the core library and the original thought network.

| Personal influence | Reading |
| --- | --- |
| Arthur Schopenhauer | The World as Will and Representation |
| Friedrich Nietzsche | Thus Spoke Zarathustra, The Gay Science, Beyond Good and Evil, On the Genealogy of Morality |
| Henry David Thoreau | Walden |
| Albert Camus | The Myth of Sisyphus |
| Ayn Rand | The Fountainhead |
| W. Somerset Maugham | The Moon and Sixpence |

A connection records influence. **Positions I endorse** and **Positions I reject** gather explicit choices about principles, beliefs, assumptions, personal values, propositions and readings in the main comparison matrix. Partial or uncertain views remain in their original editors. The external comparison section links to analytical concepts. Reading an external theory or taking a note does not change any position or add an influence. The map has no automatic expansion. Personal graph nodes and earlier private entries remain untouched.

## Changes and use

- **Editions.** [Compare V1.0 and V1.1](https://subtext-studio-ebon.vercel.app/philosophy/builder#evolution) shows the six original statements, ten additions and separate private edits. P001–006 and RQ1–10 retain their original identifiers. P007–016 and RQ11–20 extend the notebooks. Each supplied claim includes an editorial objection, rival explanation, boundary condition and revision prompt.
- **Manifesto.** The supplied English text and a Chinese translation are available to readers. A separate draft in each language supports snapshots. The original manifesto and principle names are edition content. Personal edits do not alter them.
- **Individualism Lab.** Compare any two of eleven concepts, follow suggested connections, inspect examples and limits, and record private interpretations.
- **Comparative Literature.** Compare Roark and Strickland on eleven dimensions with an editable third perspective. The other four influences appear as interpretive questions. Fictional behavior, author-affiliated commentary, criticism and personal judgment are distinguished.
- **Responsibility Audit.** Create multiple records. Select overlapping descriptions and grounds, then assess consent, reliance, burden, legitimacy, refusal and alternatives. An audit can remain open. Deleting one removes its associated snapshots.
- **Rational Self-Pursuit and Ethical Decision Sandbox.** Five example scenarios have three editable actions apiece, twelve comparison dimensions, a qualitative worksheet and a versioned final judgment. The scenario and action names carry into the model.
- **Constrained Utility Model.** [Explore a case](https://subtext-studio-ebon.vercel.app/philosophy/modeling#constrained/A). Adjust seven synthetic terms, choose an objective or set custom weights. Set hard or soft limits in nine domains. Review the feasible set, Pareto plot and one-weight sensitivity curves. The existing utility model and modeling families remain available.

## Scope and limitations

The calculator compares three discrete actions at a time. Hard limits require an explicit assessment. An unmet hard limit rules out an action, and an unknown hard limit keeps it pending. Soft concerns remain visible without a numerical penalty. Harm and responsibility-conflict costs start at zero and are optional. A utility maximum reflects the assumptions entered. It carries no moral, empirical or legal authority. Objective alternatives are weighted sums. Free-text alternatives remain notes. The Pareto calculation compares weighted benefit and cost among feasible actions only.

The edition comparison uses the supplied statements and private working revisions. Historical belief snapshots and saved drafts remain separate. It cannot reconstruct earlier edits that were never saved. The schema remains at IndexedDB version 2. New fields live in the existing research table, separate from manuscripts. Lab JSON backs up the private records and Markdown includes their fields. Downloaded files may contain personal material. Data stored in one browser or origin does not automatically sync to another.

## Verification and sources

The concept pages link to external references. The interpretive examples and exercises are original. Reading records checked include [On Liberty, chapters III–IV](https://www.gutenberg.org/files/34901/34901-h/34901-h.htm), the Stanford Encyclopedia entries on [autonomy](https://plato.stanford.edu/entries/autonomy-moral/), [relational autonomy](https://plato.stanford.edu/entries/feminism-autonomy/), [egoism](https://plato.stanford.edu/entries/egoism/), [altruism](https://plato.stanford.edu/entries/altruism/), [integrity](https://plato.stanford.edu/entries/integrity/), [moral responsibility](https://plato.stanford.edu/entries/moral-responsibility/), [promises](https://plato.stanford.edu/entries/promises/) and [special obligations](https://plato.stanford.edu/entries/special-obligations/).

The literary comparison distinguishes [Maugham’s text](https://www.gutenberg.org/files/222/222-h/222-h.htm), the [Ayn Rand Institute’s account](https://aynrand.org/novels/the-fountainhead/) and [academic discussion of Rand](https://plato.stanford.edu/entries/ayn-rand/). The four other readings use existing library references. No invented dialogue is attributed to a historical person.

## Implementation

| Area | Files |
| --- | --- |
| UI and navigation | `src/app/philosophy/{layout.tsx,personal.css}`, `src/components/philosophy/{Builder,Sandbox}.tsx`, `src/components/philosophy/personal/{Framework,Perspectives,Cases,Constrained}.tsx` |
| Study integrations | `src/components/philosophy/research/{Notebook,Modeling}.tsx`, `src/features/philosophy/research/problems.ts` |
| Content and computation | `src/features/philosophy/personal/{framework,criticism,readings,literature,decisions}.ts` |
| Persistence | `src/lib/philosophy/research.ts` |
| Verification | `src/tests/{personal,research}.test.ts`, `e2e/{personal,philosophy}.py`, [testing guide](TESTING.md) |

ESLint, TypeScript, all 52 unit and integration tests and the Next.js production build passed. Isolated Chrome profiles checked the six-person map, positions, new workspaces, snapshots, restore, 11 Chinese phone-width layouts, existing research flows, 30 philosophy checks and 21 writing checks. Broader browser and screen-reader testing remains outstanding.
