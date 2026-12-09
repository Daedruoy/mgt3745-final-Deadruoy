# Self-Review

Written 2026-12-03, before the observation window closes on 2026-12-08. The RAT verdict, the production verdict, and the resolution of docs/DECISION-001.md come after that date, and this file is updated then.

| Criterion | Evidence (link) | What I would improve |
|---|---|---|
| Specification | [context/PROJECT.md](../context/PROJECT.md) (reframe, stance, three measures, CAIEA domain), [context/USERS.md](../context/USERS.md) (two interviews, two job statements), [context/FEATURES.md](../context/FEATURES.md) (F-06 and F-07 rows, the field table, Kano hypotheses) | F-06-1 says the page marks the extra fields required, and the page does not ([evals/judgment.md](../evals/judgment.md), finding 1). The reframe in PROJECT.md was written on 2026-11-23, after the HW3 to HW5 builds, so it records what the interviews showed and is not a prediction. Two interviews and three observed users support problem-solution fit and nothing stronger. |
| Architecture | [docs/ADR-001.md](ADR-001.md) (the Gate, the negative consequences, the reversal trigger), [context/ARCHITECTURE.md](../context/ARCHITECTURE.md) (the current diagram, the Trust Boundary, the controls table) | Anyone with the link can read every entry and post one, and a status change checks only a name. No branch protection rule exists on main, so working through pull requests is a habit and not a structure. A real login is the first change before any use beyond this course. |
| Implementation | [worker/src/index.js](../worker/src/index.js), [app.js](../app.js), [index.html](../index.html), [schema.sql](../schema.sql) | The list shows updates oldest first, against the rule in context/CLAUDE.md. The Pending badge is small beside a large Mark completed button, and the title field is labeled "Update" (docs/FEEDBACK.md). Claude drafted much of the page and Worker (DDR-004, DDR-006). The one row I built myself, F-07, is a Performance row, so the brief's hand-built Must-be requirement is not met (the amendment in DDR-003). |
| Delegation | [docs/DDR-LOG.md](DDR-LOG.md), [DDR-001](DDR-001.md) to [DDR-006](DDR-006.md) | Three records were written after the work: DDR-001, DDR-004, and the first session under DDR-002. The attribution of one SQL statement is unresolved between Copilot and Claude (DDR-004). DDR-006 cost me 1.0 hour against my by-hand estimate, and DDR-005 was a net cost too. A DDR committed before every tool from the first day would have made the log complete. |
| Verification | [context/EVALS.md](../context/EVALS.md), [evals/worker.test.js](../evals/worker.test.js), [evals/judgment.md](../evals/judgment.md), [docs/FEEDBACK.md](FEEDBACK.md), [docs/DECISION-001.md](DECISION-001.md) | The RAT and Prediction Stake were committed on 2026-11-27, before the F-06 evals (2026-11-29) and code. 25 of 25 evals passed locally, on a fresh clone, and once against production. Two graders agreed on 3 of 3 rows, but every grade was Pass, so the eval did not test disagreement. The Tight number is one chair's three test posts, timed by me. The verdicts are not written yet. |
| Communication | [README.md](../README.md), [docs/DEPLOY.md](DEPLOY.md), [docs/FEEDBACK.md](FEEDBACK.md) | I ran the local steps from a fresh clone on 2026-12-02 and found the README sent the evals to the production Worker, which I fixed. No one has run the deploy steps in their own Cloudflare account. The second reader's reading of the documents gave an example for only one of three questions. |
| Craft | [styles.css](../styles.css), [context/DESIGN.md](../context/DESIGN.md), [context/STANDARDS.md](../context/STANDARDS.md) | User text goes in with textContent, every value reaches SQL through bind(), controls are labeled, errors use role="alert", and styles.css records its contrast ratios. DESIGN.md lists four gaps: 0.85rem text is 13.6px against a 14px minimum, a radius that differs from STYLE.md, three raw #fff values, and the Pending badge. |

## Homogenization Check
What about this deliverable could AI not have generated without you? Point to evidence: the Gate decisions, DDR rationale, the RAT, your real users, your decision memo.

Written 2026-12-03, before the observation window closes. The part that depends on the decision is written after 2026-12-08.

**What I decided.** I decided the product's features from what would benefit my chapter most and what closely resembled how the chapter actually works. The evidence is the two interviews in context/USERS.md and the Kano table in context/FEATURES.md.

**What I did not catch myself.** I did not find an error in a draft by reading it. The errors listed in docs/DDR-001.md and docs/DDR-002.md surfaced when I ran checks, most of them suggested by Claude or by the Copilot audit: recomputing the Gate totals, a search of styles.css, the Marketplace pages, and the Node release schedule.

**What my users did that no draft predicted.** The Secretary asked to assign tasks to people (docs/FEEDBACK.md).

**The decision.** The decision on the stop rule in docs/DECISION-001.md is written after the observation window closes on 2026-12-08. It is mine, and I make it from the raw notes in docs/FEEDBACK.md.

Decision, written 2026-12-09 after the observation window: The feature set looked like what an AI would produce for a chapter announcement tool, a posting form with update types and a status badge on each update. It fit chapter functions, so I accepted it. What the AI would not have given me was the work style of the fraternity, which I got from the three user sessions: the Secretary asked for task assignment and for a field that must be filled in before submitting. The functionality and the chapter context were mine. The AI wrote code and wording from what I supplied.

## Stranger test

2026-12-03: failed. The reader called it a Trello-like assignment board, could not say who it was for, and did not find the live page.
Fix: README top rewritten (PR for branch readme-top).
Stranger test, 2026-12-04: passed with a different reader. They said it is an announcement board for the chapter's officers, not a task board, and found the live page on GitHub Pages.

## Design findings

### Finding 1: status tracking reads as a task board
What I saw: On 2026-12-03 a stranger who looked at the page and the README said it looked like a Trello-like assignment board and could not say who it was for. The screenshot shows a list of updates with Pending badges and a Mark completed button.
Why it happened: The Pending badge and Mark completed button come from F-07. I built F-07 because the Secretary wanted to see whether a chair had finished a task. That is task tracking, on a page whose purpose is announcements.
What it says about the product (your call): F-07 pulls the page toward a task board, which is what the Secretary asked for and not what a brother reading an announcement needs. A brother needs the time, place, amount, or attire. The status badge is for the chair and the Secretary, and it is the most visible thing on the page. The README fix helped a reader who read it. A reader who only sees the page still gets the wrong idea.
What I would change (your call): Make the type and the key detail (time, amount, or attire) the most prominent part of each update, and make the status badge smaller or visible only to the poster. I would do this after 2026-12-08 and test it with a new stranger.
Not changed now because: the page is frozen during the observation window.

### Finding 2: required fields are enforced but not marked
What the requirement said: F-06-1 said each update type shows its required fields and marks them required.
What is built: The form shows only the fields for the chosen type, and the Worker rejects an update that is missing a required field. The form does not mark any field as required.
How the eval found it: In evals/judgment.md both graders passed F-06-1 on "present". Reading the document for "marks them required" found no marker in the built form. The finding came from the document-reading evidence.
Impact on a chair (your call): A chair learns a field is required only after the post fails. With the median post time at 1:16, a rejected post costs a minute or more, and the page gives no hint ahead of time.
What I would change (your call): Add a visible required marker to each required field for the chosen update type, after 2026-12-08.
Not changed now because: the page is frozen during the observation window.