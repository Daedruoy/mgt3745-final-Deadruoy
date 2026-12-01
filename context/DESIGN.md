---
tokens:
  color:
    ink:         { $type: color, $value: "#0D0D0D" }
    paper:       { $type: color, $value: "#F7F1DE" }
    accent:      { $type: color, $value: "#A8842C" }
    accent-dark: { $type: color, $value: "#8A6B1F" }
    meta-text:   { $type: color, $value: "#6B5015" }
    line:        { $type: color, $value: "#DDD0A8" }
    warning:     { $type: color, $value: "#922020" }
  font:
    body:        { $type: fontFamily, $value: ["Arial", "Helvetica", "sans-serif"] }
  space:
    unit:        { $type: dimension, $value: "8px" }
  radius:
    card:        { $type: dimension, $value: "0.3rem" }
---
# Design rationale

Merged on 2026-12-01 (Audit 1, docs/AUDIT.md). The values are the ones in styles.css, the CSS custom properties in :root. context/STYLE.md keeps the rationale and the refusals. Use token names, never raw values.

## Why these values, for this user

Brothers check the page on a phone between classes, so it favors large tap targets, readable text, and the chapter's own colors. Black and old gold are the fraternity's colors, so the page looks like it belongs to the chapter and not to generic software. The cream background keeps the gold from reading flat, which pure white does. One family, Arial, renders on any device without waiting on a web font.

## Where each token is used

- ink: text, headings, and form field borders.
- paper: the page background.
- accent: buttons, the Completed badge, and the line under each section heading. Never body text, because gold fails contrast on a light background at small sizes.
- accent-dark: button borders, the hover state, and the keyboard focus outline.
- meta-text: secondary text (the posted-by line, the details line, and the Pending badge), 7.04:1 on paper according to the comment in styles.css.
- line: the dividers between list items and the border of the Pending badge.
- warning: error messages and the border of a field with an error. Nothing else.

Contrast recorded in styles.css: ink on accent is 5.56:1 (button text and the Completed badge). The contrast of warning on paper is not recorded.

## Where warning may and may not appear

It may appear only on an error message or an invalid field. It may not mark a deadline, a pending status, or any urgency, because STANDARDS.md rule 7 forbids inventing urgency the chair did not enter.

## Known gaps, 2026-12-01

1. STYLE.md set a minimum text size of 14px. styles.css uses 0.85rem for the posted-by line, the details line, and the status badge, which is 13.6px at the default size.
2. STYLE.md set a radius of 4px. styles.css uses 0.3rem, about 4.8px at the default size, and this file follows the CSS.
3. styles.css uses a raw #fff in three places: the input background (line 30) and the hover text of the button and of .mark-complete-btn (lines 44 and 103). It is not a token.
4. The Pending badge is small and outlined, while the Mark completed button is large and gold. During the observed session on 2026-12-01 the Secretary was unsure whether a highlighted Mark completed button meant the update was completed (docs/FEEDBACK.md).

None of these is fixed here. The page changes after the observation window closes on 2026-12-08.