const asyncHandler = require("../../shared/asyncHandler");
const visitorService = require("./visitor.service");
const { sendSuccess } = require("../../shared/response");

const createVisitor = asyncHandler(async (req, res) => {
  const visitor = await visitorService.create(req.user, req.body);
  sendSuccess(res, { statusCode: 201, message: "Visitor created", data: visitor });
});

const listVisitors = asyncHandler(async (req, res) => {
  const visitors = await visitorService.list(req.user, req.query);
  sendSuccess(res, { message: "Visitors fetched", data: visitors });
});

const getVisitorById = asyncHandler(async (req, res) => {
  const visitor = await visitorService.getById(req.user, req.params.id);
  sendSuccess(res, { message: "Visitor fetched", data: visitor });
});

const updateVisitor = asyncHandler(async (req, res) => {
  const visitor = await visitorService.update(req.user, req.params.id, req.body);
  sendSuccess(res, { message: "Visitor updated", data: visitor });
});

module.exports = { createVisitor, listVisitors, getVisitorById, updateVisitor };
