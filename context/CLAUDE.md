# CLAUDE.md

Status: current as of 2026-12-01. Read context/STANDARDS.md and the rows you are touching in context/FEATURES.md before editing. STANDARDS.md is normative. If this file conflicts with it, report the conflict and repair the wrong one, and do not choose silently.

Agents reach this file through AGENTS.md at the repository root and through .github/copilot-instructions.md. No root CLAUDE.md exists, so Claude Code does not load this file on its own. Read it first.

## What this is

A deployed page where Nu Mu chairs post time-sensitive chapter updates, so a brother who checks the group chat once a day finds them before they are buried. The page (index.html, app.js, styles.css) calls a Cloudflare Worker (worker/src/index.js) backed by one D1 table (schema.sql). The diagram, the Trust Boundary, and the controls are in context/ARCHITECTURE.md.

## Rules specific to this project

Code conventions live in STANDARDS.md and are not repeated here.

1. Display order: within each list, show the most recently submitted update first, so a chair who posts sees it at the top. Known gap, 2026-12-01: as built, the list is oldest first. GET /entries orders by id ascending and app.js appends in that order. No row in FEATURES.md and no eval checks the order yet. Do not change the order without a FEATURES.md row and an eval.
2. Show submitted items only as what a chair entered. Do not imply an update was seen or acknowledged unless that is recorded, and do not invent urgency or a deadline.
3. The F-06 field names and labels are shared by three files: requiredExtrasByType in worker/src/index.js, extrasByType in app.js, and requiredExtras in evals/worker.test.js. The Worker's 400 messages use the labels, and the evals check them. Change all three together.
4. schema.sql and the databases change together. After a schema change, recreate the local database from schema.sql and check it with PRAGMA table_info(entries). A deployed Worker that writes a column the table lacks fails every post.
5. Never run the evals against the production Worker or a database that holds real updates. They write rows. Use a local Worker and a local database (context/AGENTS.md).
6. Never run a deploy, a rollback, or any wrangler command with --remote. A human runs those, and the order of changes is in docs/DEPLOY.md.
7. Never add a dependency without a row in context/TOOLS.md first.
8. Never invent interview evidence, user quotes, test results, dates, or numbers. Every number and date in a file traces to a command output, a file, or a page.
9. Do not edit files in context/ unless the task names them. Changes go through a pull request.

## The DDR rule

Before using output from any tool that writes more than a line or two, commit its Delegation Disclosure Record in docs/, named DDR-NNN.md, and add a row to docs/DDR-LOG.md. Record the tool and model, what information crossed to the tool, who is accountable, and how the output was verified, and finish the Outcome section afterward. An assistant that helped build a feature is not its only grader.

## When we disagree about AI use

Report the conflict to me, align the code to STANDARDS.md, and update the file that is wrong. Task-specific rules, layout limits, and commit message wording go in the task prompt, not here.

## Record carried forward from HW3

The Colleague Test below is my HW3 work, kept as written.

### Colleague Test

**Reviewer:** Aaron

**What they understood correctly:** They correctly identified this as a system handling time-sensitive updates for the Nu Mu chapter, and described most of the rules as clear and effective for Claude to follow without further explanation.

**What they misunderstood or asked about:** They asked how newer updates are ordered in the current-items view, specifically whether new entries appear above or below existing ones, and whether the list is sorted by timestamp at all.

**Revision made:** Added a line to CLAUDE.md specifying that updates display in reverse-chronological order, most recent first, within their current or older grouping, so an agent extending this feature later doesn't have to guess or introduce an inconsistent order.