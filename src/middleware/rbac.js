const { AppError } = require("../shared/errors");

function requirePermission(permissionCode) {
  return (req, _res, next) => {
    if (!req.user) return next(new AppError("Unauthorized", 401, "UNAUTHORIZED"));
    if (!req.user.permissions.includes(permissionCode)) {
      return next(new AppError("Forbidden", 403, "FORBIDDEN"));
    }
    return next();
  };
}

module.exports = { requirePermission };
