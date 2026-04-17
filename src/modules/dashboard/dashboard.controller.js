const asyncHandler = require("../../shared/asyncHandler");
const { sendSuccess } = require("../../shared/response");
const dashboardService = require("./dashboard.service");

const getMetrics = asyncHandler(async (req, res) => {
  const data = await dashboardService.metrics(req.user);
  sendSuccess(res, { message: "Dashboard metrics fetched", data });
});

module.exports = { getMetrics };
