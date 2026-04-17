const asyncHandler = require("../../shared/asyncHandler");
const candidateService = require("./candidate.service");
const { sendSuccess } = require("../../shared/response");

const createCandidate = asyncHandler(async (req, res) => {
  const candidate = await candidateService.create(req.user, req.body);
  sendSuccess(res, { statusCode: 201, message: "Candidate created", data: candidate });
});

const listCandidates = asyncHandler(async (req, res) => {
  const candidates = await candidateService.list(req.user);
  sendSuccess(res, { message: "Candidates fetched", data: candidates });
});

const uploadResume = asyncHandler(async (req, res) => {
  const result = await candidateService.uploadResume(req.user, req.params.id, req.file);
  sendSuccess(res, { statusCode: 201, message: "Resume uploaded", data: result });
});

module.exports = { createCandidate, listCandidates, uploadResume };
