const express = require("express");
const validate = require("../../middleware/validate");
const { requirePermission } = require("../../middleware/rbac");
const PERMISSIONS = require("../../shared/permissions");

const {
  createVisitor,
  listVisitors,
  getVisitorById,
  updateVisitor,
} = require("./visitor.controller");

const {
  createVisitorSchema,
  updateVisitorSchema,
  visitorQuerySchema,
} = require("./visitor.schema");

const router = express.Router();

router.get(
  "/",
  requirePermission(PERMISSIONS.VISITOR_READ),
  validate(visitorQuerySchema, "query"),
  listVisitors
);

router.get(
  "/:id",
  requirePermission(PERMISSIONS.VISITOR_READ),
  getVisitorById
);

router.post(
  "/",
  requirePermission(PERMISSIONS.VISITOR_CREATE),
  validate(createVisitorSchema),
  createVisitor
);

router.put(
  "/:id",
  requirePermission(PERMISSIONS.VISITOR_UPDATE),
  validate(updateVisitorSchema),
  updateVisitor
);

module.exports = router;