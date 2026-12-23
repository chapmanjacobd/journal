# AI Prompts

1. Run `git sample-files --count=10` and inspect the listed files. 2. Propose targeted improvements. For each: planned edit, trade-offs, edge cases, ambiguities. 3. Wait for explicit approval before editing. 4. After approval, delegate independent tasks to subagents with a scope, file ownership, and acceptance criteria. 5. Verify subagent output against the repo before finishing.

## Code review
- Find confusing logic and anything that looks wrong.
- Find unfinished scaffolding, contradictions, and redundant features beyond simple TODOs. List blocking ambiguities.
- Remove compatibility shims where possible. There are few users, so migration is not a concern yet.
- Evaluate each critique in the prompt and mark it valid or invalid.
- Review `git show HEAD` as a PR.
- Fix pre-existing bugs you encounter.
- Reduce file interdependency and indirection
- Check unmerged PRs and git mergr-or-rebase each with their target branch and push any resolved conflicts

## Data and state design
- Review planned data types and schemas for performance and storage cost. Include existing schema that the plan leaves unchanged.
- Build a decision table covering every state and output. List edge cases and a guard for each.

## Testing and diagnostics
- Exercise the site in Playwright Chromium (Blink). Note bugs and odd behavior per engine.
- Exercise the site in Playwright Firefox (Gecko). Note bugs and odd behavior per engine.
- Exercise the site in Playwright WebKit. Note bugs and odd behavior per engine.
- Exercise the app in the Android emulator. Note bugs and odd behavior.
- Review workflow and other tests for:
  - UX gaps: common tasks that take more than 2 CLI commands.
  - Duplicates: commands with the same type signature, regardless of name.
  - Candidates for subcommand merging or core API refactoring. Skip backward compatibility; the project is alpha.
- Summarize journalctl lines from the last 25 hours that repeat more than 5 times.
- Delete any test that still passes when the feature it covers is removed.
- Require each fix to have a failing test first.
- Distinguish between measured facts (logs, stack traces, query plans, etc) and hypotheses (causal claim not yet tested). Mark untestable assumptions as assumptions.

## Conventions and tooling
- Check for modern Linux conventions: XDG base directories, signal handling, exit codes, path and permission handling, POSIX shell and filesystem assumptions. List irregularities.
- Make `make lint` pass by fixing the code to match the linter. Do not add ignores or change lint config.

## Documentation and technical writing
- Rewrite future or transitional phrasing ("will", "now", "previously") as present-tense behavior.
- Trim verbose docs. Prefer a short list or table over prose.
- Remove dead links and stale commands.
- Align docs and interfaces with ADS-STE100. Merge true synonyms into one term. Do not add a terms section.
- Remove repeated bold lead-ins. Reserve bold for key metrics and comparisons.
- Edit only sentences you need to change for clarity or accuracy.
- Keep paragraphs near 50 words; force split at 100.
- Prefer long CLI options (`--verbose`, not `-v`) so code needs fewer comments.

## Planning
- Split the work into plans. Put structural changes first.
- Make each plan self-contained so an agent can run it alone: include context, files, and acceptance criteria.
- Inspect the worktree, plans, docs, and recent history. Report simplifications, contradictions, and blocking decisions.

## Presentation and slide decks

Copyedit and technically review the deck, then implement the fixes. Do not stop at a list of suggestions.

- Copyedit for clarity, concision, and consistent voice.
- Review as an expert. Flag claims that are hand-wavy, misleading, or missing a caveat.
- Fact-check every claim. Flag anything overstated or wrong.
- Transition audit:
  - Flag abrupt jumps.
  - Add one bridge slide per gap.
  - Move concepts after their prerequisites.
- Opening: make the first 3 slides hook the audience and state the talk's promise.
- Audience: keep the advanced depth, and open each section with an accessible summary.
- Limits per slide:
  - 35–45 words.
  - One core takeaway with up to 3 short bullets.
  - Scannable fragments, not sentences or dense paragraphs.
- Fix text overflow, cramped tables, dense code, and inconsistent tags. Split any slide that exceeds the limits into consecutive slides.
