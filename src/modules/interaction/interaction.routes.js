const express = require("express");
const validate = require("../../middleware/validate");
const { requirePermission } = require("../../middleware/rbac");
const { createInteraction, listInteractions } = require("./interaction.controller");
const { createInteractionSchema, listInteractionsSchema } = require("./interaction.schema");

const router = express.Router();

router.get("/", requirePermission("interaction.read"), validate(listInteractionsSchema, "query"), listInteractions);
router.post("/", requirePermission("interaction.create"), validate(createInteractionSchema), createInteraction);

module.exports = router;
