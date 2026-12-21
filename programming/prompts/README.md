# AI Prompts

Read `~/j/programming/prompts/README.md`. Inspect the current repository state. Run `git sample-files --count=10`. Inspect the listed files and propose targeted improvements related to those files. Present your proposed changes to the user. Include planned edits, trade-offs, edge cases, and any ambiguity. Ask for explicit approval before making edits. Once approved, delegate independent or parallelizable tasks to subagents with clear scopes, file ownership, and acceptance criteria, then review and verify their output against the repo before finishing.

## Code review
- Scan the repo for any confusing logic or things that don't seem quite right
- Check for unfinished scaffolding beyond simple TODO checks; and any incomplete, contradictory, or redundant features. Any blocking ambiguities?
- Can we simplify anything by removing compatibility guarantees? we have a small number of users so far so migration and compat aren't important yet.
- which of the following critiques are valid?
- Do a PR review of git show HEAD
- Fix pre-existing bugs as you work

## Data and state design
- Interrogate the data types and schema we plan to use for its performance and data storage costs, as well as any existing data and schema that will be as-of-yet unchanged by our plans.
- Make a decision table for all the states and outputs. Think about possible edge-cases and suggest guarding strategies

## Testing and diagnostics
- play around with this site in playwright Chromium (Blink) and note any bugs or strange behavior.
- play around with this site in playwright Firefox (Gecko) and note any bugs or strange behavior.
- play around with this site in playwright WebKit and note any bugs or strange behavior.
- play around with this in the android emulator and note any bugs or strange behavior.
- Take a look at the workflow tests and other tests to see where there are gaps in UX (eg. a common task requiring more than 2 CLI commands); as well as duplicated functionality (ignore different names for things--like if there's two different commands but they both have the same type signature). Identify candidates for subcommand merging or core API refactoring. backward compatibility is not needed anywhere at this time as everything is alpha.
- aggregate the most common (with at least repeat qty >5) lines in journalctl from the last 25 hours.
- If deleting the feature would not fail the test, the test is decoration. Delete the test instead.
- Good tests have an aspect of falsifiability. A fix without a prior failing state is an unverified guess.
- Explicitly distinguish measured facts (logs, stack traces, query plans) from causal hypotheses. Mark unverified assumptions as assumptions--especially for untestable hypotheses.

## Conventions and tooling
- Verify that this codebase is following modern linux conventions (XDG base directories, signal handling, exit codes, path/permission handling, POSIX shell/filesystem assumptions) and note any Unix/POSIX irregularities
- Lets get `make lint` passing by strictly following linting recommendations. don't add ignores or modify lint config

## Documentation and technical writing
- Rewrite transitional/future phrasing ("will", "now", "previously") into present-tense behavior.
- If the documentation is too verbose, rewrite .md to be better technical writing but don't get too crazy.
- In general, keep things concise and tidy: no dead links, no stale commands, no walls of prose where a short list or table is clearer.
- Adhere the documentation and application interfaces to the ADS-STE100 standard. Ensure confusing or duplicated synonyms are not distinct before conflating / coalescing. But don't add a definition or terms section literally to the document.
- Remove repetitive bold lead-ins. Use bold only for key metrics, comparisons, and meaningful emphasis.
- Do not needlessly churn text: only edit sentences touched for clarity or accuracy; do not rewrite uninvolved paragraphs for style.
- Split up paragraphs to be up to fifty words or so and up to 100 words if the paragraph does not naturally split
- Prefer long options over short options so that extra code comments are not needed

## Planning
- Break down these tasks into user decision artifact plans where structural changes happen first. Include context for a future agent in each plan as they will be executed independently
- Inspect the current worktree, repository plans/docs, and recent history, then report concrete simplifications, contradictions, and decisions that are blocking or worth resolving.

## Presentation, readability

- Do a full copyedit pass for clarity, concision, and consistent voice.
- Do a full technical review and then implement the fixes yourself, not just a list of suggestions.
- Review for an expert. Flag every claim that is hand-wavy, misleading, or missing an important caveat.
- Do a transition audit: read the deck top to bottom, flag every abrupt jump, and propose one bridge slide for each gap.
- Rewrite this deck for a mixed audience: keep the advanced depth but make every section accessible from the first slide of each section.
- Find concepts introduced before their prerequisites and reorder or add bridge slides.
- Tighten the opening: make the first 3 slides create a stronger hook and state the promise of the talk.
- Fact-check every claim. Flag anything overstated or wrong.
- Audit every slide for text overflow, cramped tables, overly dense code, and inconsistent tagging. Split or simplify.
- Enforce visual readability and cognitive load limits: max words per slide: 35~45 words, max concepts per slide: 1 core takeaway (supported by up to 3 brief bullet points)
- Formatting: Use scannable fragments, not full sentences or dense paragraphs. If any slide exceeds these limits, split it into consecutive slides.
