---
name: microservice-architecture
description: Convert scattered or monolithic code into a microservice-oriented repository layout
confidence: 1.0
learned_from: "manual:microservice-agent-bootstrap"
learned_at: "2026-07-08T00:00:00.000Z"
usage_count: 0
success_count: 0
failure_count: 0
negative_examples: []
---

# Microservice Architecture Migration

## Instructions

1. Inventory the repository using `read` and safe `cli` listing commands.
2. Identify domain boundaries from routes, filenames, data access, and business verbs.
3. Write `docs/architecture/migration-plan.md` before structural edits.
4. Create `apps/api-gateway`, `services/<domain>`, and `packages/shared` as needed.
5. Rename files and folders to consistent kebab-case or conventional names.
6. Move behavior into service modules while keeping imports valid.
7. Refactor code only when it makes the new service boundary clearer or safer.
8. Never delete without explicit permission; document proposed deletes in `docs/pending-deletions.md`.
9. Write `docs/architecture/migration-summary.md` with every created, moved, renamed, edited, and pending-deletion path.

## Output Format

- **Plan**: service boundaries and target structure
- **Changes**: created/renamed/edited paths
- **Pending deletions**: exact paths needing approval
- **Validation**: checks run and remaining risks
