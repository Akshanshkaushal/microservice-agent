# Technical Memory

## Microservice Layout

Use this target layout unless the repository clearly needs a different boundary:

```text
apps/api-gateway/src/server.js
services/auth/src/auth.service.js
services/payments/src/payments.service.js
services/orders/src/orders.service.js
services/notifications/src/notifications.service.js
packages/shared/db/src/client.js
packages/shared/models/src/user.model.js
docs/architecture/migration-plan.md
docs/architecture/migration-summary.md
docs/pending-deletions.md
```

## Refactor Rules

- Replace string-built SQL examples with parameterized query style.
- Add small input validation at service boundaries.
- Keep the API gateway thin; service modules own domain behavior.
- Use kebab-case for archived or renamed files.
- Avoid hidden deletion: rename/move for review, or ask for terminal approval before removal.

## Validation

- Run JavaScript syntax checks where possible.
- Import the generated API gateway in `NODE_ENV=test` when dependencies are installed.
