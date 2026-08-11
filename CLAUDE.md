# CLAUDE.md — FE-03 Profile Settings

Project-specific rules for the settings-form validation workflow.

## Validation rules

1. **Trim before validating required text fields.** Call `.trim()` on name and email values before checking emptiness, minimum length, or email format. Whitespace-only input must fail as empty; leading/trailing spaces must not make a valid email invalid.

2. **Expose invalid fields accessibly.** When a field fails validation, set `aria-invalid="true"`, link the field to its error with `aria-describedby` pointing at the error element's `id`, and show a visible error message next to that field. Remove `aria-invalid` and `aria-describedby` when the field becomes valid.

3. **Verify validation with automated tests.** Run `node --test validation.test.js` after validation changes. Tests must cover: required name, required email, invalid email, whitespace-only or padded input, correction of an invalid field, and valid submission values.

4. **Do not claim backend submission on success.** Success feedback must state that nothing was sent to a server. This project has no backend; use `preventDefault()` on valid submit and show local confirmation only.

5. **Do not rely on color alone for errors.** Pair error styling with visible text (e.g. an "Error:" prefix and message) and a non-color cue such as an invalid-field border. Success feedback should likewise use text and structure, not color only.

## Form behavior

- Validate individual fields on blur; validate the full form on submit.
- Do not show field errors before the user interacts with that field (blur or submit).
- Clear field errors as the user corrects input after the field has been touched.
- Hide success feedback when the user edits the form again.
- Notification preference is optional; do not require it.

## Scope

- Modify only files needed for the feature. Do not add external libraries or a backend.
- Keep existing HTML structure, labels, and styles; extend rather than redesign.
