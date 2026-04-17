const express = require("express");
const validate = require("../../middleware/validate");
const { requirePermission } = require("../../middleware/rbac");
const PERMISSIONS = require("../../shared/permissions");

const {
  createCta,
  listMyCtas,
  updateCtaStatus,
  listCtas,
} = require("./cta.controller");

const {
  createCtaSchema,
  updateCtaStatusSchema,
  listCtasSchema,
} = require("./cta.schema");

const router = express.Router();

// All CTAs
router.get(
  "/",
  requirePermission(PERMISSIONS.CTA_READ),
  validate(listCtasSchema, "query"),
  listCtas
);

// My CTAs
router.get(
  "/mine",
  requirePermission(PERMISSIONS.CTA_READ),
  listMyCtas
);

// Create CTA
router.post(
  "/",
  requirePermission(PERMISSIONS.CTA_CREATE),
  validate(createCtaSchema),
  createCta
);

// Update CTA Status
router.patch(
  "/:ctaId/status",
  requirePermission(PERMISSIONS.CTA_UPDATE),
  validate(updateCtaStatusSchema),
  updateCtaStatus
);

module.exports = router;