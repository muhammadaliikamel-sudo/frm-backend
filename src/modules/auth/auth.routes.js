const express = require("express");
const validate = require("../../middleware/validate");

const { login } = require("./auth.controller");
const { loginSchema } = require("./auth.schema");

const router = express.Router();

// Public route (no auth required)
router.post(
  "/login",
  validate(loginSchema),
  login
);

module.exports = router;