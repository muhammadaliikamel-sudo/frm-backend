const env = require("./config/env");
const { verifyDatabaseConnection } = require("./config/database");
const app = require("./app");
const prisma = require("./config/prisma");
const logger = require("./shared/logger");

let server;

async function shutdown(signal) {
  logger.info(`Received ${signal}, shutting down`);
  await prisma.$disconnect().catch((err) =>
    logger.error("Prisma disconnect error", { message: err.message })
  );
  if (server) {
    server.close(() => process.exit(0));
  } else {
    process.exit(0);
  }
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

async function start() {
  try {
    await verifyDatabaseConnection({
      retries: env.dbConnectRetries,
      delayMs: env.dbConnectRetryDelayMs,
    });
  } catch {
    await prisma.$disconnect().catch(() => {});
    process.exit(1);
  }

  server = app.listen(env.port, () => {
    logger.info(`FRM backend listening on http://localhost:${env.port}`, {
      apiBase: "/api/v1",
    });
  });
}

start().catch((err) => {
  logger.error("Unhandled startup error", { message: err.message, stack: err.stack });
  process.exit(1);
});
