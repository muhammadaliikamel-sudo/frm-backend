const prisma = require("./prisma");
const logger = require("../shared/logger");

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Runs a trivial query against PostgreSQL via Prisma.
 * @returns {Promise<void>}
 */
async function pingDatabase() {
  await prisma.$queryRaw`SELECT 1`;
}

/**
 * Verify PostgreSQL is reachable (SELECT 1).
 * Optional retries help when the API container starts before Postgres in Docker Compose.
 *
 * @param {object} [options]
 * @param {number} [options.retries] - attempts (default from env or 10)
 * @param {number} [options.delayMs] - wait between attempts (default from env or 2000)
 */
async function verifyDatabaseConnection(options = {}) {
  const retries = options.retries ?? Number(process.env.DB_CONNECT_RETRIES ?? 10);
  const delayMs = options.delayMs ?? Number(process.env.DB_CONNECT_RETRY_DELAY_MS ?? 2000);

  logger.info("Verifying PostgreSQL connection (SELECT 1)...");

  let lastError = null;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      await pingDatabase();
      logger.info(`Database connection OK (SELECT 1 succeeded, attempt ${attempt}/${retries})`);
      return;
    } catch (err) {
      lastError = err;
      const msg = err.message || String(err);
      logger.warn(`Database connection attempt failed`, {
        attempt,
        retries,
        message: msg,
      });
      if (attempt < retries) {
        logger.info(`Retrying database connection in ${delayMs}ms`);
        await sleep(delayMs);
      }
    }
  }

  logger.error("FATAL: Could not connect to PostgreSQL after all retries", {
    retries,
    lastMessage: lastError?.message,
    code: lastError?.code,
  });
  throw lastError || new Error("Database connection failed");
}

module.exports = { pingDatabase, verifyDatabaseConnection };
