const asyncHandler = require("../../shared/asyncHandler");
const { sendSuccess } = require("../../shared/response");
const adminService = require("./admin.service");

const createUser = asyncHandler(async (req, res) => {
  const user = await adminService.createUser(req.user, req.body);
  sendSuccess(res, {
    statusCode: 201,
    message: "User created",
    data: user,
  });
});

const listUsers = asyncHandler(async (req, res) => {
  const users = await adminService.listUsers(req.user);
  sendSuccess(res, {
    message: "Users fetched",
    data: users,
  });
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await adminService.updateUser(req.user, req.params.userId, req.body);
  sendSuccess(res, {
    message: "User updated",
    data: user,
  });
});

const deleteUser = asyncHandler(async (req, res) => {
  const payload = await adminService.deleteUser(req.user, req.params.userId);
  sendSuccess(res, {
    message: "User deleted",
    data: payload,
  });
});

const listRoles = asyncHandler(async (_req, res) => {
  const roles = await adminService.listRoles();
  sendSuccess(res, {
    message: "Roles fetched",
    data: roles,
  });
});

const listLookups = asyncHandler(async (req, res) => {
  const data = await adminService.lookups(req.user);
  sendSuccess(res, {
    message: "Lookup tables fetched",
    data,
  });
});

module.exports = {
  createUser,
  listUsers,
  updateUser,
  deleteUser,
  listRoles,
  listLookups,
};