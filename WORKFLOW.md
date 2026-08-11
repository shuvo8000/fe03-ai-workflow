# FE-03 AI-Assisted Workflow Drill

## Feature

Profile Settings form validation.

## Round 1 — Vague Prompt

Branch: `fe03-vague`

Prompt: “Add validation to the settings form.”

Describe the actual result:

- 3 files changed: `index.html`, `script.js`, `style.css` (113 insertions, 2 deletions from baseline)
- Name required (≥2 characters); email required with basic format validation
- Validation on submit and blur; inline errors and success message
- Basic ARIA (`aria-describedby`, `aria-invalid`, `role="alert"`, `role="status"`)
- Notification checkbox remained optional

## Round 2 — Precise Prompt

Branch: `fe03-precise`

Describe the actual result:

- 5 files from baseline: `index.html`, `style.css`, `script.js`, `validation.test.js`, `CLAUDE.md` (296 insertions, 1 deletion)
- Explicit requirements: trimmed input, touched-state gating, accessible errors, honest success feedback
- `aria-invalid` only when invalid; keyboard focus on invalid field or success message
- Explicit edge cases and automated verification

## Specific Diff Comparison

`fe03-vague..fe03-precise`: 5 files changed, 242 insertions, 58 deletions.

**Validation rules:** Both trim input and enforce name and email rules. Round 2 adds touched-state gating and live re-validation after blur.

**Error behavior:** Round 1 shows errors on every blur with always-on `aria-describedby`. Round 2 hides errors until interaction, clears on correction, and focuses the first invalid field on failed submit.

**Accessibility:** Round 1 uses `.input-error` and `aria-invalid="false"` when valid. Round 2 uses `[aria-invalid="true"]`, “Error:”/“Success:” prefixes, `aria-required`, and conditional `aria-describedby`.

**Edge cases:** Round 1 had none tested. Round 2 tests nine cases below.

**Testing:** Round 1 had no tests. Round 2 added `validation.test.js` (9 Node tests).

**Review effort:** Round 1 needed manual review to catch misleading success text, always-on ARIA, and missing focus management. Round 2 required a longer prompt and more files, but explicit requirements and tests eased verification. No timed measurements were recorded.

## Correctness

The precise prompt clarified success behavior and validation timing. Round 2 honestly states nothing was sent to a server; Round 1 implied a save. Automated tests gave repeatable verification Round 1 lacked.

## Accessibility

Round 1 relied mainly on red `.input-error` styling. Round 2 added non-color-only cues, `aria-required`, live success feedback (`aria-live="polite"`), and a focusable success region (`tabindex="-1"`).

## Edge Cases

Round 2 tested: empty name; one-character name; whitespace-only name; empty email; invalid email; email with leading/trailing spaces; empty form; correcting invalid input; valid submission.

## Review Effort

Round 1 needed less specification but more ad hoc checking. Round 2 needed more detail yet produced a more verifiable result through tests and constraints.

## AI Mistake Caught

The AI initially attempted to call `successMessage.focus()` on a paragraph that was not focusable. This was caught during review and fixed by adding `tabindex="-1"` to the success message.

## Verification

Command: `node --test validation.test.js`

Actual result: 9 tests passed, 0 failed.

## Project Rules

`CLAUDE.md` covers trimming input, accessible errors, automated tests, truthful success feedback, and non-color-only error communication.

## Lessons Learned

Vague prompts deliver features quickly but leave gaps in correctness, accessibility, and verifiability. Precise specifications with constraints, examples, edge cases, and automated verification produce reviewable results; human review still catches issues like the unfocusable success message.
