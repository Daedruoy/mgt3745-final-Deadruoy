# AGENTS.md

## Setup
npm install
npm run dev
python3 -m http.server 5500

npm run dev starts the Worker on port 8787, using worker/wrangler.toml. The second command serves the page from the repository root.

## Test
npm test runs node:test over evals/. It needs the API variable, and it writes rows, so run it only against a local Worker and a local database:
1. npx wrangler d1 execute mgt3745-final-entries --local --file=schema.sql --config worker/wrangler.toml
2. npx wrangler d1 execute mgt3745-final-entries --local --file=evals/fixtures/legacy-entry.sql --config worker/wrangler.toml
3. In one terminal, npm run dev. In another, API=http://localhost:8787 npm test

If the table already has the old shape, drop it first with --command "DROP TABLE IF EXISTS entries;". All tests must pass before a pull request. Never point API at the production Worker or at a database that holds real updates.

## Boundaries
Never write to context/ without a pull request. Never read .dev.vars. Never commit backup.sql or any database export. Never run a deploy or a wrangler command with --remote. Change schema.sql and the databases together (context/CLAUDE.md, rule 4).

## Review
Commit the DDR before using a tool that writes more than a line or two. Open a draft pull request from a branch, link the DDR, and request review.