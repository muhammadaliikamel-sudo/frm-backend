const asyncHandler = require("../../shared/asyncHandler");
const { sendSuccess } = require("../../shared/response");
const documentService = require("./document.service");

const uploadDocument = asyncHandler(async (req, res) => {
  const doc = await documentService.upload(req.user, req.file);
  sendSuccess(res, { statusCode: 201, message: "Document uploaded", data: doc });
});

const linkDocument = asyncHandler(async (req, res) => {
  const link = await documentService.link(req.user, req.body);
  sendSuccess(res, { statusCode: 201, message: "Document linked", data: link });
});

module.exports = { uploadDocument, linkDocument };
