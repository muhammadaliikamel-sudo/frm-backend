const asyncHandler = require("../../shared/asyncHandler");
const interactionService = require("./interaction.service");
const { sendSuccess } = require("../../shared/response");

const createInteraction = asyncHandler(async (req, res) => {
  const interaction = await interactionService.create(req.user, req.body);
  sendSuccess(res, { statusCode: 201, message: "Interaction created", data: interaction });
});

const listInteractions = asyncHandler(async (req, res) => {
  const interactions = await interactionService.list(req.user, req.query);
  sendSuccess(res, { message: "Interactions fetched", data: interactions });
});

module.exports = { createInteraction, listInteractions };
