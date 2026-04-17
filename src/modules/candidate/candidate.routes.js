const express = require("express");
const validate = require("../../middleware/validate");
const { requirePermission } = require("../../middleware/rbac");
const upload = require("../../middleware/upload");
const PERMISSIONS = require("../../shared/permissions");

const {
  createCandidate,
  listCandidates,
  uploadResume,
} = require("./candidate.controller");

const { createCandidateSchema } = require("./candidate.schema");

const router = express.Router();

router.get(
  "/",
  requirePermission(PERMISSIONS.CANDIDATE_READ),
  listCandidates
);

router.post(
  "/",
  requirePermission(PERMISSIONS.CANDIDATE_CREATE),
  validate(createCandidateSchema),
  createCandidate
);

router.post(
  "/:id/resume",
  requirePermission(PERMISSIONS.CANDIDATE_UPDATE),
  upload.single("file"),
  uploadResume
);

module.exports = router;