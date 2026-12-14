# Testing

## Automated checks

```bash
npm run lint        # ESLint (next/core-web-vitals + typescript + react-hooks v7 rules)
npm run typecheck   # tsc --noEmit (strict)
npm test            # Vitest
npm run build       # Next.js production build
npm run check       # all four
```

### Unit & integration tests (Vitest)

Tests live in `src/tests/` and run real repositories against an in-memory IndexedDB (`fake-indexeddb`); each test gets a fresh database.

| Suite | Covers |
| --- | --- |
| `text.test.ts` | CJK + Latin counting, mixed punctuation; ProseMirror JSON → Markdown / plain text |
| `manuscript.test.ts` | Chapter create / reorder / duplicate / delete with cascade + unlink; autosave content; writing-session deltas; snapshot restore preserves current text as an automatic snapshot |
| `knowledge.test.ts` | Chapter-anchored history (carry-forward, later edits never alter earlier chapters); reader/character discrepancy detection; action-vs-knowledge warnings |
| `narrative.test.ts` | Independent chronological vs narrative reordering; causes-after-effects and cycle detection; dangling cause cleanup on delete; flashback / flash-forward classification; nonlinearity |
| `backup.test.ts` | Export → JSON → import round trip creates a new, fully re-keyed project with internally consistent references; invalid and future-schema backups rejected; duplicate & cascade delete; Markdown / text manuscript export; demo seeding is idempotent under concurrent calls |
| `philosophy.test.ts` | Philosophy Lab: every framework section present in English and Chinese; required references and all five source types; complete qualitative matrix; ten debates × six frameworks; seed graph integrity (documented vs interpretive, no personal seed content); bilingual library search; debate assembly; six decision readings without a verdict; belief version diffs; idempotent concurrent seeding; node delete cascades edges; seed restore; timeline reordering; reflections / decisions / versions / debates persistence; JSON export → import round trip; Markdown export |
| `research.test.ts` | IndexedDB upgrade, concurrent field edits, versions, removal of related data, legacy and malformed imports, corpus links, utility, posterior odds and paired factorial contrasts |
| `personal.test.ts` | Six original influences, stable edition history, reading and review links, isolated audit deletion, JSON restore, feasible sets, ties, Pareto dominance and changing objectives |

All 52 tests across eight suites passed.

## End-to-end workflows (Playwright)

`e2e/workflows.py` drives a real Chrome against a running server and checks the ten required workflows. Requires Python 3 and `pip install playwright && playwright install chromium`.

```bash
npm run build && npm start &          # or npm run dev
BASE_URL=http://localhost:3000 python3 e2e/run.py e2e/workflows.py
BASE_URL=http://localhost:3000 python3 e2e/philosophy.py
BASE_URL=http://localhost:3000 python3 e2e/run.py e2e/research.py
BASE_URL=http://localhost:3000 python3 e2e/run.py e2e/personal.py
```

| # | Workflow | Checks |
| --- | --- | --- |
| 1 | Create a project | dialog → project opens in Writing Studio |
| 2 | Write and edit multiple chapters | typing; **Chinese IME composition** simulated via Chrome DevTools `Input.imeSetComposition` (text inserted once, no stray pinyin); add chapter; *Saved locally*; find & replace all |
| 3 | Refresh and verify persistence | reload → last document reopens; chapter 1 text intact |
| 4 | Reorder chapters | keyboard drag (Space, ↓, Space); order persists after reload |
| 5 | Characters & relationships | create two characters; connect nodes on the graph; edit relationship type; persists after reload |
| 6 | Timeline events reordered independently | three events; move one in narrative order; chronological order unchanged; both persist |
| 7 | Knowledge across chapters | set Reader = known at ch1; ch2 shows "carried over"; set suspected at ch2; ch1 still known |
| 8 | Notes | capture two notes with tags; note search; project-wide search finds manuscript text |
| 9 | Export & restore | backup JSON (chapters + knowledge present); Markdown manuscript; import creates "(restored)" copy, original kept |
| 10 | Themes | System → Light → Dark toggles `html.dark` |

**Result (this build, production server, Chrome):** 21 / 21 checks passed, no console errors.

### Philosophy Lab end-to-end (`e2e/philosophy.py`)

The lab suite checks bilingual search, passage links, genre and layout controls, comparison selection, and the graph editor. It also checks reflection, decision, belief version and debate workflows, local persistence, both export formats, and opening an existing manuscript. At phone width it exercises navigation, the comparison dialog, graph search, and creating a connection without dragging.

Use `CHROME_PATH` for a specific browser executable in the lab suite. The writing suite accepts `PLAYWRIGHT_CHANNEL=chrome` for an installed Chrome browser.

All 30 lab checks passed in Chrome against the production build with no console errors.

### Research workspaces (`e2e/research.py`)

In a clean browser profile, follow a concept to a paper, change scenarios, inspect a model, edit an event and add a graph pathway. Create a question, open its experiment and download synthetic data. Compare proposition versions, restore a JSON backup, check Markdown and test action deletion. Check eleven mobile sections in Chinese dark mode. The harness accepts `PLAYWRIGHT_CHANNEL=chrome`.

### My Philosophy V1.1 (`e2e/personal.py`)

Check the exact influence map, explicit endorsement and rejection, V1.0 comparison, concept and literature notes, responsibility audit, case sharing, constraints, synthetic plots, draft recovery and eleven Chinese phone layouts in dark mode. See the [implementation report](MY_PHILOSOPHY_V1_1.md).

## Manual checks performed

- Visual review of every module in light and dark themes at 1440×900, and the Writing Studio at 390×844 (mobile).
- AI panel with no provider configured shows the unavailable notice; `/api/ai` returns `{configured:false}`; POST returns 503.
- Snapshot save / preview / restore; chapter deletion dialog lists dependent records.

## Not covered by automated tests

- A live AI provider round trip (no API key in the test environment).
- Safari / Firefox specifics (developed and tested in Chromium).
- Very large manuscripts (> 200k words) performance profiling.
