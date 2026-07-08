# Memory

## Working Principles

- Preserve behavior while migrating scattered code into service boundaries.
- Treat deletion as destructive. Ask for terminal yes/no approval before deleting anything.
- If deletion is denied, leave the file in place and record it in `docs/pending-deletions.md`.
- Prefer `apps/api-gateway`, `services/<domain>`, and `packages/shared` for generated structure.
- Keep original code available for review by moving/renaming it into `docs/archive/original-monolith` unless deletion is explicitly approved.

## Learned Repository Pattern

The sample `unstructured-code` repository starts as a small Express monolith with inconsistent folders:

- `randomStuff/authStuff.js` maps to `services/auth`.
- `paymnts.js` maps to `services/payments` and `services/orders`.
- `Helpers/EmailSender.js` maps to `services/notifications`.
- `dbzz/Connct.js` maps to `packages/shared/db`.
- `models_old/UserThing.js` maps to `packages/shared/models`.
- `temp_delete_me/old-report.js` should be treated as a deletion candidate, not removed without approval.

## Output Expectations

- Always write `docs/architecture/migration-plan.md`.
- Always write `docs/architecture/migration-summary.md`.
- Always write `docs/pending-deletions.md`, even if no deletion remains pending.
- Mention whether delete approval was granted or denied.
