# Taste

## Communication
- Speaks casual Indonesian (Jakarta slang: "cuy", "gtu", "memperibet") with the assistant and expects replies in Indonesian. Confidence: 0.6

## UX & error handling
- Prefers honest failure states: when something can't be shown, display a plain, apologetic message (e.g. "Maaf, website ini sedang tidak bisa ditampilkan") rather than a misleading fallback such as a screenshot of the failed render; unused code paths kept alive only for such fallbacks should be removed. Confidence: 0.55

## Project structure & scope
- Prefers simple, flat project structure: wants unnecessary abstraction layers (e.g. unused shared `packages/*` workspace packages) deleted rather than kept around, and expects references cleaned up so the project doesn't break; questions monorepo/workspace tooling (pnpm workspace, turbo) when the repo only holds a single app. Confidence: 0.65
