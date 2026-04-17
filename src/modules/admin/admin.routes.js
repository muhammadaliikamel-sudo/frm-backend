const express = require("express");
const validate = require("../../middleware/validate");
const { requirePermission } = require("../../middleware/rbac");
const PERMISSIONS = require("../../shared/permissions");

const {
  createUser,
  listUsers,
  updateUser,
  deleteUser,
  listRoles,
  listLookups,
} = require("./admin.controller");

const {
  createUserSchema,
  updateUserSchema,
} = require("./admin.schema");

const router = express.Router();

router.get("/users", requirePermission(PERMISSIONS.USER_READ), listUsers);
router.post("/users", requirePermission(PERMISSIONS.USER_CREATE), validate(createUserSchema), createUser);
router.put("/users/:userId", requirePermission(PERMISSIONS.USER_UPDATE), validate(updateUserSchema), updateUser);
router.delete("/users/:userId", requirePermission(PERMISSIONS.USER_DELETE), deleteUser);

router.get("/roles", requirePermission(PERMISSIONS.ROLE_READ), listRoles);
router.get("/lookups", requirePermission(PERMISSIONS.USER_READ), listLookups);

module.exports = router;