# Nu Mu Chapter Updates

**What it is:** A page where a chapter officer posts an announcement that brothers can't miss, such as a practice time, a dues deadline, or what to wear, so it doesn't get buried in the group chat. It is an announcement board, and not a task or assignment board. It is for the Nu Mu chapter of Alpha Phi Alpha at Georgia Tech.

**Try it:** https://daedruoy.github.io/mgt3745-final-Deadruoy/ (GitHub Pages). It is public and has no login, so anything posted there is visible to anyone with the link. The data is stored in a Cloudflare D1 database behind a Cloudflare Worker (https://mgt3745-final.princemuteteke.workers.dev, which returns data and not a page).  
**Status:** Working and live. The API passes 25 of 25 evals against the deployed Worker (2026-11-30). Three real users were observed on 2026-12-01 (docs/FEEDBACK.md). The 7-day observation window closes on 2026-12-08, and the decision in docs/DECISION-001.md is resolved after that.  
**Hours spent:** About 40 across the project, which includes the 20 or so since 2026-11-21. FILL

## See It Work

![The page with the update form, the pending and completed badges, and a list of updates](docs/img/see-it-work.png)

The screenshot shows the page running locally against test entries. Each update has a type (practice or event, dues, or attire), the details that type needs, and a Pending or Completed badge, because the Secretary wanted to see at a glance whether a chair had finished a task.

## Who It Is For

Chapter chairs who post time-sensitive information, and the brothers who read it. A chair needs to post once, in one official place. A brother who checks the group chat once a day needs to find it before newer messages bury it. Today's alternatives are a casual group chat and word of mouth, and both lose information. In my interviews, a commuting general member missed a Convocation practice time that was shared informally, and the Secretary reported a wrong stepshow practice date in the newsletter because it was shared verbally. In the three user sessions on 2026-12-01, all three said they would still check the group chat first for a pressing update (docs/FEEDBACK.md).

## Run It

The evals write rows, so run them against a local Worker and a local database, never against the deployed Worker or a database that holds real updates.

```bash
npm install

# Create the local table and load one pre-F-06 row (needed by one test)
npx wrangler d1 execute mgt3745-final-entries --local --file=schema.sql --config worker/wrangler.toml
npx wrangler d1 execute mgt3745-final-entries --local --file=evals/fixtures/legacy-entry.sql --config worker/wrangler.toml

# Terminal 1: start the Worker locally (port 8787)
npm run dev

# Terminal 2: run the evals against it (expect 25 passing)
API=http://localhost:8787 npm test

# Terminal 2, optional: serve the page and open port 5500 (/index.html)
python3 -m http.server 5500
```

The page calls the deployed Worker by default (line 4 of app.js). To try it against your local Worker, change that line to `http://localhost:8787` and change it back before you commit. In a Codespace, make ports 8787 and 5500 public first, and use the forwarded address for 8787. Deploying is in [docs/DEPLOY.md](docs/DEPLOY.md).

## Rolling back

Roll the Worker back with `npx wrangler rollback <version id> --config worker/wrangler.toml`. The version ids, what I saw when I tried it on 2026-11-30, and what a rollback does not undo are in [docs/DEPLOY.md](docs/DEPLOY.md). A rollback does not change the database, so check the page and the Worker go back together.

## The Record

| Artifact | Link |
|---|---|
| Problem and success measures | [context/PROJECT.md](context/PROJECT.md) |
| Users and jobs | [context/USERS.md](context/USERS.md) |
| Features (EARS rows) | [context/FEATURES.md](context/FEATURES.md) |
| Architecture and ADRs | [context/ARCHITECTURE.md](context/ARCHITECTURE.md), [docs/ADR-001.md](docs/ADR-001.md) |
| Evals, RAT, Stakes, production verdict | [context/EVALS.md](context/EVALS.md) |
| Sourcing audit | [docs/SOURCING-AUDIT.md](docs/SOURCING-AUDIT.md) |
| Tool ledger | [context/TOOLS.md](context/TOOLS.md) |
| Delegation log | [docs/DDR-LOG.md](docs/DDR-LOG.md) |
| Decision memo | [docs/DECISION-001.md](docs/DECISION-001.md) |
| Real-user feedback | [docs/FEEDBACK.md](docs/FEEDBACK.md) |
| Scaffold audits | [docs/AUDIT.md](docs/AUDIT.md) |
| Deployment notes | [docs/DEPLOY.md](docs/DEPLOY.md) |
| Self-review with Homogenization Check | [docs/SELF-REVIEW.md](docs/SELF-REVIEW.md) |
| Judgment eval (two graders) | [evals/judgment.md](evals/judgment.md) |

## AI Use

Claude (Anthropic) drafted much of the code carried forward from HW3 and HW4, the page and the Worker for F-01 and F-02. I validated it, and the delegation records are in my earlier homework repositories, linked from docs/DDR-LOG.md. For this final project, Claude drafted ADR-001, the sourcing audit tables, the TOOLS.md columns, and this README, and it advises on the documentation under DDR-002. F-06 was planned as a hand-build (DDR-003). On 2026-11-29 I changed that, and Claude drafts it under DDR-006. GitHub Copilot is installed in the dev container and is listed in TOOLS.md.
I wrote F-07, the chair status update, myself.
