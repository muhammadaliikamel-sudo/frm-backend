# Architecture & code quality review

This document summarizes findings, severities, and changes applied (or recommended) for the FRM backend.

---

## 1. Issues found (with severity)

| Severity | Area | Issue |
|----------|------|--------|
| **High** | Multi-tenancy | CTA status updates used `findUnique({ id })` without `organizationId`, so a leaked UUID could target another tenant’s row. |
| **Medium** | Multi-tenancy | Visitor `update` used `update({ id })` only; service pre-checked org, but repository was not tenant-scoped (defense in depth). |
| **Medium** | Auth UX | JWT verify failures all returned `INVALID_TOKEN`; expired tokens were not distinguished. |
| **Medium** | Performance | Auth middleware loaded full user + nested includes; unnecessary columns and joins on every request. |
| **Low** | Performance | Visitor dedupe queries benefit from indexes on `(organizationId, email)` and `(organizationId, mobile)`. |
| **Low** | I/O | Document upload used synchronous `readFileSync` on the request path (blocks event loop under load). |
| **Low** | Observability | Unhandled errors and DB startup used ad-hoc `console.*` without structured fields. |
| **Info** | SQL injection | Prisma `$queryRaw` templates are parameterized; raw string concatenation is not used — **low risk** if that pattern is preserved. |
| **Info** | N+1 | List endpoints use Prisma `include` with bounded relations; no unbounded per-row queries observed in repositories. |

---

## 2. Suggested improvements (backlog)

1. **Centralize audit writes** — Replace scattered `prisma.auditLog.create` with a small `auditService.record()` to reduce duplication and keep payloads consistent.
2. **Refresh token endpoint** — Issue a `/auth/refresh` that validates the refresh JWT and issues a new access token (rotate or reuse policy documented).
3. **Explicit `select` on list endpoints** — Return only fields needed by API clients to shrink payloads (visitors, CTAs, candidates).
4. **Rate limiting** — Add `express-rate-limit` on `/auth/login` and optionally global IP limits.
5. **Request correlation** — Propagate `X-Request-Id` (or generate UUID) into structured logs for tracing.
6. **Helmet / CORS** — Review `helmet` and CORS options for production (strict origin list).

---

## 3. Refactored code examples (patterns applied)

### 3.1 Tenant-scoped CTA update

**Before:** `findUnique({ where: { id: ctaId } })`  
**After:** `findFirst({ where: { id: ctaId, organizationId, deletedAt: null } })`

### 3.2 Tenant-scoped visitor update

**Before:** `prisma.visitor.update({ where: { id } })`  
**After:** `updateMany({ where: { id, organizationId, deletedAt: null } })` then `findUnique` to return the row.

### 3.3 Auth: slimmer query + expired token

```js
const { verify, TokenExpiredError } = require("jsonwebtoken");

const user = await prisma.user.findUnique({
  where: { id: payload.sub },
  select: {
    id: true,
    organizationId: true,
    status: true,
    role: {
      select: {
        code: true,
        permissions: { select: { permission: { select: { code: true } } } },
      },
    },
  },
});

// ...
} catch (err) {
  if (err instanceof TokenExpiredError) {
    return next(new AppError("Access token expired", 401, "TOKEN_EXPIRED"));
  }
  return next(new AppError("Invalid token", 401, "INVALID_TOKEN"));
}
```

### 3.4 Structured logging

```js
const logger = require("../shared/logger");

logger.info("Operation done", { userId: req.user.id });
logger.error("Unhandled error", { path: req.originalUrl, errMessage: err.message });
```

### 3.5 Async file read for checksum

```js
const fs = require("fs/promises");
const fileBuffer = await fs.readFile(file.path);
const checksum = createHash("sha256").update(fileBuffer).digest("hex");
```

---

## 4. Index suggestions (Prisma schema)

Applied in `prisma/schema.prisma` on **Visitor**:

- `@@index([organizationId, email])`
- `@@index([organizationId, mobile])`

These support `findDuplicate` lookups. **Run:** `npx prisma migrate dev` (or `migrate deploy`) to apply in your database.

Existing useful indexes (unchanged): `Interaction (visitorId, createdAt)`, `Cta (organizationId, dueAt)`, `AuditLog (organizationId, createdAt)`, etc.

---

## 5. Final structure (reference)

```
src/
  config/
    env.js          # env validation
    prisma.js       # PrismaClient singleton
    database.js     # SELECT 1 ping + startup retries
  middleware/
    auth.js         # JWT + RBAC user load
    rbac.js
    validate.js
    errorHandler.js # Central errors + structured log on 500
    ...
  modules/
    <feature>/
      *.routes.js
      *.controller.js
      *.service.js
      *.repository.js
      *.schema.js
  shared/
    logger.js       # Structured logs
    errors.js
    sla.js
    ...
  routes/index.js
  app.js
  server.js
```

**Separation of concerns:** Routes → controllers (HTTP) → services (rules) → repositories (Prisma). Validation in Zod schemas at the edge.

---

## 6. Security & errors (quick reference)

| Topic | Implementation |
|-------|----------------|
| Input validation | Zod (`validate` middleware) on bodies/queries |
| SQL injection | Prisma ORM; `$queryRaw` uses tagged templates only where present |
| JWT | Access secret from env; `verify()`; distinct `TOKEN_EXPIRED` |
| Errors | `AppError` + `errorHandler`; 500s log path/method without leaking stack to client |

---

*Generated as part of the architecture pass; keep this file updated when making large behavioral changes.*
