const asyncHandler = require("../../shared/asyncHandler");
const authService = require("./auth.service");
const { sendSuccess } = require("../../shared/response");

const login = asyncHandler(async (req, res) => {
  const data = await authService.login(req.body);
  sendSuccess(res, { message: "Login successful", data });
});

module.exports = { login };
