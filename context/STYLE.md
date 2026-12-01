# STYLE.md

The tokens moved to context/DESIGN.md on 2026-12-01 (Audit 1). This file keeps the rationale and the refusals. The rationale below names the original tokens, and DESIGN.md holds their values as styles.css uses them, including the gaps between the two.

## Rationale

- **color-primary**: Black, because it's the fraternity's primary color, the interface should look like it belongs to the fraternity, not generic software.
- **color-accent**: Also a fraternity color. Old gold, used only for buttons, headings, and section dividers, never for body text, since gold fails contrast against a light background at small sizes.
- **color-background**: A cream tone rather than pure white, since white next to gold reads flat; cream keeps the warmth of the gold consistent across the page.
- **font-body / font-heading**: Arial for both, one family used everywhere, because it renders reliably on any device a brother checks the page on without waiting on a web font to load.
- **space-unit**: 8px, so every gap in the layout is a multiple of one number, which is what makes spacing look deliberate.
- **font-size-min**: 14px, since brothers are most likely checking this page quickly on a phone between classes, and anything smaller becomes hard to read at a glance.

## Refusals

Things this interface will never do, and why. Taken from the interface you
resent. Name the Law of UX it breaks (lawsofux.com).

1. No modal will ever appear for something the chair didn't explicitly ask for. Georgia Tech's registration portal does this constantly for routine actions, adding a confirmation click where none is needed. Breaks Jakob's Law: people expect this tool to behave like the well-built software they already use elsewhere, not interrupt them with friction they don't encounter on other sites.
2. No interactive element will be smaller than a comfortable thumb target on a phone screen. A dense, cramped layout like the registration portal's forces users to zoom or mis-tap. Breaks Fitts's Law: the time to acquire a target depends on its size and distance, so small buttons on a small screen slow every interaction down.

## Sources

- Admired: Notion's base interface it feels modern and properly spaced.
- Resented: Georgia Tech's registration and records portal, dense, inconsistent spacing, and routine actions buried behind several clicks.