const asyncHandler = require("../../shared/asyncHandler");
const ctaService = require("./cta.service");
const { sendSuccess } = require("../../shared/response");

const createCta = asyncHandler(async (req, res) => {
  const cta = await ctaService.create(req.user, req.body);
  sendSuccess(res, { statusCode: 201, message: "CTA created", data: cta });
});

const listMyCtas = asyncHandler(async (req, res) => {
  const ctas = await ctaService.listMine(req.user);
  sendSuccess(res, { message: "My CTAs fetched", data: ctas });
});

const updateCtaStatus = asyncHandler(async (req, res) => {
  const cta = await ctaService.setStatus(req.user, req.params.ctaId, req.body.status);
  sendSuccess(res, { message: "CTA status updated", data: cta });
});

const listCtas = asyncHandler(async (req, res) => {
  const ctas = await ctaService.list(req.user, req.query);
  sendSuccess(res, { message: "CTAs fetched", data: ctas });
});

module.exports = { createCta, listMyCtas, updateCtaStatus, listCtas };
