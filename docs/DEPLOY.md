# Deployment Notes

Last updated 2026-11-30. Deployed from the main branch.

## Front end

GitHub Pages from the main branch, root folder. URL: https://daedruoy.github.io/mgt3745-final-Deadruoy/ (set up on 2026-11-30, see the checks below).

## Worker

Worker name: mgt3745-final. URL: https://mgt3745-final.princemuteteke.workers.dev. It deploys from worker/ with `npm run deploy`, which runs `wrangler deploy --config worker/wrangler.toml`. The D1 database is mgt3745-final-entries, bound as DB. Secrets: none. The Worker reads no secret, and the database id in worker/wrangler.toml is an address, not a credential. The project calls no model, so there is no AI Gateway.

## From a clean checkout

Not yet run from a fresh clone. The steps below come from the commands I ran on 2026-11-30, and I run them from a clean clone before the final submission and record the result here.

1. `git clone https://github.com/Daedruoy/mgt3745-final-Deadruoy.git` and `cd mgt3745-final-Deadruoy`.
2. `npm install`. It installs wrangler 4.160.1, pinned in package.json, with the lockfile.
3. `npx wrangler login --device`. The token is stored by wrangler on your machine and never goes in the repository.
4. If you use your own Cloudflare account, create a database with `npx wrangler d1 create mgt3745-final-entries` and put the printed id in worker/wrangler.toml. The id in that file belongs to my account.
5. Create the table: `npx wrangler d1 execute mgt3745-final-entries --remote --file=schema.sql --config worker/wrangler.toml`.
6. Check it has 14 columns: `npx wrangler d1 execute mgt3745-final-entries --remote --command "PRAGMA table_info(entries);" --config worker/wrangler.toml`. The last column is attire_details.
7. Deploy: `npm run deploy`. It prints the Worker URL and a version id.
8. Check it: `curl -s <Worker URL>/entries` prints `[]`, and a POST with only a chairName returns `chair position required`.
9. Test it once: load the legacy fixture with `npx wrangler d1 execute mgt3745-final-entries --remote --file=evals/fixtures/legacy-entry.sql --config worker/wrangler.toml`, run `API=<Worker URL> npm test` and expect 25 passing, then wipe the test rows (step 11).
10. Point app.js line 4 at your Worker URL, and turn on GitHub Pages (Settings, Pages, deploy from the main branch, root folder).
11. Wipe the database before the first real user by dropping the table and recreating it from schema.sql. Do not run the tests against a database that holds real updates, since they write about 20 rows.

## Order of changes

The page and the Worker go out together. The Worker rejects a post that has no update type, so a page from before F-06 posting to the current Worker gets a 400 on every submission, and a page with the F-06 form posting to an older Worker loses the extra fields. When the schema changes, recreate the database from schema.sql in the same step, since a deployed Worker that writes columns the table lacks returns an error. Last time the schema file and the live database drifted (the status column, found 2026-11-12), and the PRAGMA check in step 6 is how I catch it.

## Rollback

Tried once on 2026-11-30, with an empty table, in about 5 minutes.

- Deployments before the F-06 release: 035c4573-9de0-4341-91b3-492406eaf923 (2026-11-12 18:02 UTC) and 2cf27b11-739f-44dc-ab6d-f463fb0617a3 (2026-11-12 18:27 UTC, the last version before F-06).
- F-06 release: 6c49d83a-20a6-4a5f-aa21-3d9546707958 (2026-11-30 12:53 UTC). A first deploy of the same code, 24a97a4a-0915-4e0f-8c48-2251886c7234 at 12:48 UTC, was an earlier run of `npm run deploy` from the same main branch.
- List them with `npx wrangler deployments list --config worker/wrangler.toml`.
- Roll back: `npx wrangler rollback <version id> --config worker/wrangler.toml`, and answer the prompts. It takes effect within seconds.
- What I saw: after rolling back to 2cf27b11, a post with no type was accepted and returned an entry with only the old columns. After rolling forward to 6c49d83a, the same post returned 400.
- Rollback changes code, not data. Wrangler's own warning says bound resources such as D1 are not rolled back. Entries posted before a rollback stay in the table, and the older Worker lists them without the extra fields. The older page shows no F-06 fields either, so roll the page back with the Worker.
- A bad schema is recovered from backup.sql, made with `npm run db:export` before any recreation, which is not committed. I tested the export on 2026-11-12.

## Launch steps

1. Wipe the production database (step 11 above) and check it prints `[]`.
2. Put the first real user's post in the database, and check the leading-indicator query in evals/queries/ returns 1.
3. Never run the tests against production after this.

## Known limits

- The ownership check on a status change compares names. It is not authentication, so anyone who knows a chair's name can change that chair's status (docs/ADR-001.md).
- Anyone with the page link can read and post, and no personal data beyond names and positions is stored.
- The HW4 Worker (mgt3745-hw4) is still deployed and is not used by this page after the page changes (see context/TOOLS.md).