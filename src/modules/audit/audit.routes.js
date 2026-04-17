const express = require("express");
const { requirePermission } = require("../../middleware/rbac");
const PERMISSIONS = require("../../shared/permissions");

const { listAuditLogs } = require("./audit.controller");

const router = express.Router();

router.get(
  "/",
  requirePermission(PERMISSIONS.AUDIT_READ),
  listAuditLogs
);

module.exports = router;