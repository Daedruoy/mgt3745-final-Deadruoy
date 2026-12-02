# Nu Mu Chapter Updates

**One sentence:** A web page where Nu Mu chairs post time-sensitive chapter updates in one official place, so brothers stop missing times and dates that were shared in group chats.

**Deployed:** Page: https://daedruoy.github.io/mgt3745-final-Deadruoy/ (GitHub Pages). API: https://mgt3745-final.princemuteteke.workers.dev (Cloudflare Worker and D1).
**Status:** Working and live. The API passes 25 of 25 evals against the deployed Worker (2026-11-30). Three real users were observed on 2026-12-01 (docs/FEEDBACK.md). The 7-day observation window closes on 2026-12-08, and the decision in docs/DECISION-001.md is resolved after that.
**Hours spent:** 4

## See It Work

![The product in use](docs/img/see-it-work.png)

Screenshot of the page running locally against this repository's own Worker, showing its test entries. The submitted page still calls the HW4 Worker, as the Status line says.

## Who It Is For

Nu Mu chairs, and the brothers who read their updates. A chair needs to post a time-sensitive update once, in one official place. A brother who checks the group chat once a day needs to find it before newer messages bury it. Today's alternatives are a casual group chat and word of mouth, and both lose information. In my interviews, a commuting general member missed a Convocation practice time that was shared informally, and the Secretary reported a wrong stepshow practice date in the newsletter because it was shared verbally.

## Run It

```bash
npm install

# Start the Worker locally, in its own terminal (port 8787)
npm run dev

# Serve the page, in another terminal, then open port 5500 (/index.html)
python3 -m http.server 5500

# Run the evals against a throwaway database, never one that holds real entries
API=https://mgt3745-final.princemuteteke.workers.dev npm test
```

The API URL is set on line 4 of app.js. The tests POST and PATCH entries, so they write rows. This repository's own database holds only test rows.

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
