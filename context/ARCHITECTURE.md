# Architecture

Status: current as of 2026-11-30. The sections down to the horizontal rule describe the system as deployed. Everything below the rule is carried forward from HW3 and HW4 and kept as the record.

Numbering: "ADR-001" with no prefix means docs/ADR-001.md, the decision for this final project: build on Cloudflare Workers, D1, and a static page. The two records below the rule are labeled HW3 ADR-001 and HW4 ADR-002. Files carried forward from HW3 to HW5 (context/FEATURES.md, context/EVALS.md, and the audit) use "ADR-001" and "ADR-002" in that older sense.

## Current architecture

```mermaid
flowchart LR
    subgraph Visitor["Visitor's browser (chair, brother, Secretary)"]
        PG["Page<br/>index.html, app.js, styles.css"]
    end
    subgraph GH["GitHub (public repository)"]
        PAGES["GitHub Pages<br/>serves the files on main"]
        REPO["Repository and history"]
    end
    subgraph CF["Cloudflare account (mine)"]
        W["Worker mgt3745-final<br/>GET /entries<br/>POST /entries<br/>PATCH /entries/:id/status"]
        DB[("D1 mgt3745-final-entries<br/>table entries, 14 columns")]
    end
    subgraph DEV["My machine and Codespace"]
        ED["Editor and terminal"]
        CLI["wrangler 4.160.1<br/>holds my Cloudflare login token"]
    end
    CLAUDE["Claude chat (Anthropic)<br/>only text I paste"]

    PAGES -- "page files" --> PG
    PG -- "POST: chair name, position, initiative, title, date, type, extra fields" --> W
    W -- "GET: every entry, to any caller" --> PG
    W -- "prepared statements with bind()" --> DB
    CLI -- "deploy, schema, export" --> W
    CLI -- "schema and exports" --> DB
    ED -- "git push" --> REPO
    REPO -- "publishes main" --> PAGES
    ED -. "pasted text" .-> CLAUDE
```

The HW4 Worker (mgt3745-hw4) is still deployed for my earlier homework. The page stopped calling it on 2026-11-30, and it is not in the diagram.

## Components

| Component | Runs on | Source | Operated by |
|---|---|---|---|
| Page | A visitor's browser, served by GitHub Pages | index.html, app.js, and styles.css at the repository root | I publish it. GitHub serves it. |
| Worker | Cloudflare | worker/src/index.js, configured in worker/wrangler.toml | Me |
| Database | Cloudflare D1, database mgt3745-final-entries, bound as DB | schema.sql, one table with 14 columns | Me |
| Deploy tool | My machine and the Codespace | wrangler 4.160.1, pinned in package.json | Me |
| Evals | My machine, against a local Worker and a local database | evals/worker.test.js, evals/fixtures/, evals/queries/ | Me |

How to deploy, in what order the page and the Worker change, and how to roll back are in docs/DEPLOY.md.

## Trust Boundary

Each crossing answers three questions: what crosses, to whom, and who is accountable. I am accountable for every one.

| # | Crossing | What crosses | To whom, and under what terms |
|---|---|---|---|
| 1 | Browser to Worker (write) | Chair name, chair position, initiative, update title, event or deadline date, update type, and the extra fields for that type (start time, location, amount, payment method, attire details). Anyone who opens the page can send it, because there is no login. | Cloudflare, under its free-tier terms, in a region I did not choose. Cloudflare logs request metadata, including IP address and timestamp, by default. |
| 2 | Worker to browser (read) | Every stored entry, to any caller. The Worker allows every origin (CORS "*"), so any page can call it. | Whoever holds the Worker's URL, which is in the public repository. |
| 3 | Worker to D1 | The same fields, through prepared statements with bind(). | The D1 database in my Cloudflare account. There is no delete endpoint. An entry leaves only when I drop the table or edit the database with wrangler. |
| 4 | Me to Cloudflare, through wrangler | Worker code, the schema, and database exports. My login token is stored by wrangler on my machine, outside the repository. The export file backup.sql is git-ignored. | Cloudflare, under my account. |
| 5 | Me to GitHub | All code, documents, and history, in a public repository. GitHub Pages publishes the files on main to the public. | GitHub, under my account. |
| 6 | Me to Anthropic (Claude chat) | Repository text and terminal output that I paste. Nothing is automatic. Claude cannot read the repository, Cloudflare, or my machine. No key, token, or chapter data is pasted on purpose. Exception: on 2026-11-12 I pasted wrangler output that showed my Cloudflare account id, my school email, and the token's permission scopes, but no token value, plus a one-hour signed download link for a test-data export that has since expired. | Anthropic, under the terms of my claude.ai account. Record: docs/DDR-002.md. |
| 7 | Me to GitHub Copilot | Repository contents, as context, while Copilot is on. It is installed in the dev container and has been off for this workspace since 2026-11-27. It ran for Audit 1 on 2026-11-23 (docs/DDR-005.md) and drafted one statement in HW4 (HW5 DDR-002). | GitHub and the model vendor behind Copilot, under my GitHub account. |

What does not cross:
- The product calls no model, so no user data goes to an AI vendor.
- The Worker reads no secret. worker/wrangler.toml holds a database id, which is an address and not a credential.
- Nothing from the HW4 database is in this system. The final database was created fresh.

## Controls: instruction or structure

A structure is enforced by the code or the platform. An instruction is a rule that a person has to follow.

| Control | Type | What enforces it | The gap |
|---|---|---|---|
| SQL values reach the database through bind() | Structure | Every query in worker/src/index.js that takes a value uses prepare().bind(). The rule behind it is STANDARDS.md rule 9. | No eval tests injection. F-07-5 is checked by reading the handler. |
| Required fields, update type, and date are checked | Structure | The Worker returns a 400 before it writes (F-06-2 to F-06-4, checked by npm test). | The page's own checks are a convenience and the server is the control. |
| Only the chair who posted can change an update's status | Structure, weak | The Worker compares the submitted name with the stored name (F-07-3). | It is a name comparison, so anyone who knows the name can change that status. |
| Who can read or post | No control | Anyone with the link can read every entry and post one. | Recorded in docs/ADR-001.md. Authentication is the fix, and it comes before any use beyond this course. |
| User text goes in with textContent | Instruction | STANDARDS.md rule 5 and context/CLAUDE.md. | Nothing tests it. |
| No credential in the repository | Structure for the Worker and wrangler, instruction elsewhere | The Worker reads no secret. wrangler keeps my token in my home directory. .gitignore lists .dev.vars and backup.sql. | Nothing scans the history. |
| The evals never write to production | Instruction | README.md and context/EVALS.md say to run them against a local Worker and database. | Nothing stops API= from naming the production URL. I did that once on purpose on 2026-11-30, 25 of 25, before launch. A guard that refuses a production URL would make it a structure. It is not built. |
| A DDR exists before a tool is used | Instruction | The DDR rule in context/CLAUDE.md and the course brief. | Broken before 2026-11-21. docs/DDR-004.md was written after the work. |
| What Claude can reach | Structure | Claude has no access to the repository, Cloudflare, or my machine. Its output reaches the repository only when I paste and commit it. | I could paste anything, so what crosses depends on my care. |
| Copilot stays off | Instruction (a per-workspace setting) | Disabled for this workspace since 2026-11-27. | A new Codespace turns it back on. |
| Changes to main go through a pull request | Instruction | My habit and the PR template. No branch protection rule exists on main, so nothing stops a direct push. | The same gap as DDRs: it holds only while I follow it. The fix is a protection rule on main. |

## What a builder can do without my approval

- Claude: nothing reaches the repository, Cloudflare, or production unless I paste it and run the command myself.
- Copilot: it can only suggest code in my editor while it is on. It is off for this workspace.
- bolt.new and Google AI Studio (HW5 and HW6, not used in this project): both wrote to a live Worker during generation without being asked (HW5 DDR-001 and the error log in context/EVALS.md). That is why the evals run against a local database.
- No builder holds a Cloudflare token or can deploy.

## Limits and negative consequences

- Anyone with the link can read every entry and post one, and a status change checks only a name.
- No page or endpoint edits or deletes an entry. A mistaken post stays until the table is recreated.
- The page needs a live connection and does not work offline.
- Only an instruction keeps test rows out of production.
- The schema file and the database can drift apart. It happened with the status column (found 2026-11-12). F-06 added five columns, and I recreated the production table from schema.sql on 2026-11-30 and checked it with PRAGMA table_info.
- Free-tier limits apply to Workers and D1 (context/TOOLS.md).

---

## Carried forward from HW3 and HW4

The records below are my HW3 and HW4 work, kept as written. The HW3 records describe the first build, which kept entries in localStorage. The HW4 records move entries to Cloudflare D1. Their headings were relabeled on 2026-11-30 so they cannot be confused with docs/ADR-001.md, and the Gate totals in them were corrected to 79, 47, and 40 in an Audit 1 fix.

## HW3 Gate (carried forward)

**Feature:** F-01/F-02, a chair submits a time-sensitive update through a form; the system logs it with a timestamp and displays it in a current-items view, split by submission recency.

**Hard constraints:** zero budget, roughly one week, and limited ability to read code well enough to verify something I didn't build myself.

**Three options:** Hand-built, Existing-service, AI-assisted build.

**Scoring anchors (1–5, 5 always most favorable):** 1 = clearly fails this criterion for my situation, 3 = adequate with some tradeoff, 5 = clearly the best fit for my situation on this criterion.

| Criterion | Weight | Hand-built option | Existing-service option | AI-assisted build |
|---|---:|---:|---:|---:|
| Cost to start | 3 | 3 (9) | 4 (12) | 4 (12) |
| Cost to maintain | 5 | 3 (15) | 2 (10) | 3 (15) |
| Time to working | 4 | 3 (12) | 4 (16) | 5 (20) |
| Inspectability | 4 | 5 (20) | 2 (8) | 2 (8) |
| Switching cost | 2 | 3 (6) | 2 (4) | 3 (6) |
| Fit to spec | 5 | 3 (15) | 2 (10) | 4 (20) |
| **Total** | | **77** | **60** | **81** |

**Sensitivity check:** if I raise Fit to spec's weight from 5 to 4, the totals become Hand-built 74, Existing-service 58, AI-assisted build 77. AI-assisted still wins, and the order of all three options doesn't change. The decision is not sensitive to that one weight moving by a point.

**Result:** AI-assisted wins, narrowly over Hand-built. Existing-service is clearly out, mostly because no generic template is likely to match the specific service that I require to help my chapter run smoother.

## HW4 Gate (carried forward)

Where should entries live now that they must survive a cleared cache?

| Criterion | Weight | Build (Worker + D1) | Buy (hosted BaaS) | Delegate (AI builder hosts it) |
|---|---|---|---|---|
| Cost to start | 2 | 4, real cost was time, not money; free tier, already done | 4, estimated, most BaaS have fast free-tier setup | 3, estimated, still requires prompting, review, and a second migration off what's already built |
| Cost to maintain | 3 | 3, free tier covers this project's scale; I now understand the code enough to fix it | 2, estimated, another vendor relationship and dashboard to track | 2, estimated, maintenance depends entirely on a tool I don't control and haven't tested |
| Time to working | 5 | 5, it's done and verified, working right now | 3, estimated, plausible but unverified | 2, estimated, would require abandoning the current working build and starting over on a new platform |
| Inspectability | 2 | 4, I read and debugged this Worker myself this week, real earned inspectability, not full mastery | 2, estimated, depends entirely on the vendor's abstraction | 1, honest low score, no experience reading what an AI-hosted builder actually generates or deploys |
| Switching cost | 2 | 2, scored from Session B experience: moving off localStorage took real hours, new commands, new debugging, a genuine cost | 2, estimated, likely comparable since another migration | 3, estimated, lower switching cost only because nothing has been built there yet, easier to walk away from a decision never made |
| Fit to spec | 5 | 5, the assignment requires this exact thing, a Worker + D1 built by hand this week, so fit is essentially guaranteed by requirement | 2, estimated, a hosted BaaS wasn't what the assignment specified, would likely require justifying a deviation | 2, estimated, the assignment explicitly frames this week's hand-build as separate from and prerequisite to any Delegate decision |
| **Weighted total** | | **79** | **47** | **40** |

## HW4 ADR-002 (carried forward): Entries move from localStorage to Cloudflare D1

**Status:** Accepted
**Supersedes:** ADR-001

### Context
Nu Mu chapter updates previously lived only in localStorage, tied to one browser on one device, and did not survive a cleared cache or follow a chair to a second device. That stopped being enough the moment more than one person needed to see the same updates: a chair posting from their phone and the secretary checking from a laptop need to see the same data, which localStorage cannot provide.

What crosses: every field a chair submits, chair name, chapter position, initiative, update title, and event or deadline date, leaves the browser and is stored in Cloudflare D1. To which vendor: Cloudflare, under their free-tier terms, in a region not chosen or controlled by me. Under what terms: no cost at this project's scale, governed by Cloudflare's standard terms of service. Who is accountable: I am. I created the database, hold the wrangler login token in this Codespace, and am responsible for what happens to chapter members' submitted data on Cloudflare's infrastructure.

### Decision
I will build the backend myself as a Cloudflare Worker backed by D1, rather than use a hosted backend-as-a-service or delegate hosting to an AI builder. This choice is scored in the Gate above: Build won with a real, tested implementation already working (79), well ahead of Buy (47) and Delegate (40), both of which were scored from estimation since I didn't try either this week.

### Alternatives considered
Buy (hosted backend-as-a-service): a service like Supabase or Firebase could plausibly host this data with less setup code. I did not try this, so its Cost to start and Time to working scores are estimates, not experience. It scored lower primarily on Fit to spec; this assignment specifically requires a Worker and D1 built by hand this week, so an off-the-shelf service would have required justifying a deviation from the assignment itself.

Delegate (AI builder hosts it): a tool like bolt.new could generate and host a backend from a prompt. I generally prefer AI-assisted builds, as stated in HW3. Still, I have no experience with a Delegate-hosted backend, and the assignment requires building this week's Worker by hand, so inspectability scored lowest here (1) for exactly that reason; I would have no way to verify what a Delegate-hosted backend was actually doing.

### Consequences
This makes trust and debugging easier: I read, wrote, and fixed real errors in this Worker myself this week, like the login timeout, the D1 binding check, and the validation logic, so I understand what's actually running.

Something got harder: deleting an entry is no longer possible from the UI. My HW3 version had a working delete button backed by localStorage; this week's Worker only implements GET and POST, since I chose not to build one under this week's time constraint. Chapter updates are now effectively permanent once posted, a real loss of functionality compared to HW3 that a future ADR will address if the chapter actually needs to correct or remove mistaken entries.

Also harder: offline use is now impossible. HW3 worked with no network at all; this week's version fails to load or save anything without a live connection to Cloudflare, which is a real tradeoff for a chapter tool brothers may want to check between classes with data or bad wifi.

Also worth noting: CORS is left open (`access-control-allow-origin: "*"`) rather than narrowed to a specific origin, since this Codespace's forwarded-port URL is not a fixed production address and would break for a grader running the page from a separate Codespace, per the README's own How to Run instructions. This trades a small amount of Craft-criterion tightening for actual reproducibility.

### Revisit trigger
Revisit this decision if the chapter's usage grows past what the free tier comfortably handles, if a real need for deleting or editing entries emerges, or if I gain enough experience with a Delegate-hosted option to score its Inspectability honestly rather than as an estimate.

## HW3 ADR-001 (carried forward)

Title and date: ADR-001, 2026-09-17: Build the F-01/F-02 submission-and-log feature assisted by AI rather than buy an existing service or manually build out every feature.
Status: Superseded by ADR-002
Door / concrete acquisition and execution choice: AI-assisted, both this week's prototype and the eventual Notion dashboard, built and maintained with AI directly rather than an off-the-shelf template or an entirely hand-built model that I won't be able to fully flesh out in a reasonable time.
Context: Zero budget, a one-week window, and an acceptance of submission-based splitting, acknowledgment tracking without disclosing individual reasons, that generic templates aren't built for. I'm not yet strong at writing code, which weakens my ability to flesh out my model entirely by hand. Brothers have also reported that added burden from new tools is a real cost, not a hypothetical one, so long-term maintainability matters as much as getting something working this week.
Decision: I will build the F-01/F-02 feature assisted with AI rather than buy an existing service or fully manual, because time to working and Fit to spec outweigh the Inspectability of a Hand-built model.
Consequences and revisit trigger: This makes the output time of this tool much faster and will allow me to update it consistantly. My only trigger would be the handoff of this tool as the next president would require a large onboarding to be able to update the tool.