const asyncHandler = require("../../shared/asyncHandler");
const auditService = require("./audit.service");
const { sendSuccess } = require("../../shared/response");

const listAuditLogs = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit || 100);
  const rows = await auditService.list(req.user, limit);
  sendSuccess(res, { message: "Audit logs fetched", data: rows });
});

module.exports = { listAuditLogs };
