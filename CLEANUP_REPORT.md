# Safe cleanup report — FRM backend

Date: 2026-04-08

## 1. Deleted files

**None.** No entire files were removed. The codebase under `src/` and `tests/` is fully wired from `src/app.js` → `src/routes/index.js` → feature modules; no orphan modules were found.

## 2. Refactored / removed dead code (confirmed safe)

| Location | Change | Reason |
|----------|--------|--------|
| `src/modules/audit/audit.service.js` | Removed `log()` | Never called; audit rows are created via `prisma.auditLog.create` in domain services. |
| `src/modules/audit/audit.repository.js` | Removed `create()` | Only used by the removed `audit.service.log()`. |
| `src/middleware/rbac.js` | Removed `requireRole` | Not imported anywhere in the project. |

## 3. Kept but suspicious / needs review

| Path | Notes |
|------|--------|
| `.qodo/` | Tooling/agent folder (not referenced by Node). Safe to keep; delete only if your team does not use Qodo. |
| `uploads/` | Runtime upload directory (created by multer). Do not delete; consider `.gitignore` if not already ignored. |
| `.env` | Local secrets — never commit; not part of app `require()` graph. |
| Duplicate audit writes | Multiple services call `prisma.auditLog.create` directly instead of a single `auditService` helper — intentional duplication for now; consolidating would be a larger refactor. |
| `admin.controller` → `adminService.lookups(req.user)` | `lookups()` currently ignores `actor` for data scope (returns global roles/permissions). Review if org-scoped lookups are required. |

## 4. Tests

- `npm test` — **passed** after cleanup (Jest + Supertest).

## 5. Final structure (main app tree)

```
frm-backend/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/          # feature modules (routes → controller → service → repository)
│   ├── routes/
│   ├── shared/
│   ├── app.js
│   └── server.js
├── tests/
│   ├── integration/
│   └── unit/
├── docker-compose.yml
├── Dockerfile
├── jest.config.js
├── package.json
└── README.md
```

## 6. Optional improvements (not applied)

- **Folder structure:** Introduce `src/controllers/`, `src/services/`, `src/repositories/` and thin `modules/*` barrels, or keep current “module folder” pattern (already consistent).
- **Naming:** Rename `document` module folder to `documents` if you want plural resource names everywhere.
- **Split large files:** None are unusually large; `README.md` is the longest file.
- **Centralize audit:** Add `auditLog.write({ ... })` in `shared/` or `audit.service` and replace inline `prisma.auditLog.create` calls (reduces duplication, needs careful testing).
- **Add `.gitignore`:** `node_modules/`, `.env`, `uploads/`, `coverage/`.
