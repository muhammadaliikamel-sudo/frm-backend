const express = require("express");
const { requirePermission } = require("../../middleware/rbac");
const PERMISSIONS = require("../../shared/permissions");

const { getMetrics } = require("./dashboard.controller");

const router = express.Router();

router.get(
  "/metrics",
  requirePermission(PERMISSIONS.DASHBOARD_READ),
  getMetrics
);

module.exports = router;