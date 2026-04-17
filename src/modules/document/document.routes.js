const express = require("express");
const validate = require("../../middleware/validate");
const { requirePermission } = require("../../middleware/rbac");
const upload = require("../../middleware/upload");
const PERMISSIONS = require("../../shared/permissions");

const {
  uploadDocument,
  linkDocument,
} = require("./document.controller");

const { linkDocumentSchema } = require("./document.schema");

const router = express.Router();

router.post(
  "/upload",
  requirePermission(PERMISSIONS.DOCUMENT_CREATE),
  upload.single("file"),
  uploadDocument
);

router.post(
  "/link",
  requirePermission(PERMISSIONS.DOCUMENT_CREATE),
  validate(linkDocumentSchema),
  linkDocument
);

module.exports = router;