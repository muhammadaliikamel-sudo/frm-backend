const { Prisma } = require("@prisma/client");
const logger = require("../shared/logger");

function errorHandler(err, req, res, _next) {
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      success: false,
      error: { code: err.code, message: err.message, details: err.details || null },
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    return res.status(400).json({
      success: false,
      error: {
        code: `PRISMA_${err.code}`,
        message: "Database constraint error",
        details: err.meta || null,
      },
    });
  }

  logger.error("Unhandled error", {
    path: req.originalUrl,
    method: req.method,
    errName: err.name,
    errMessage: err.message,
  });

  return res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Unexpected server error",
    },
  });
}

module.exports = errorHandler;
