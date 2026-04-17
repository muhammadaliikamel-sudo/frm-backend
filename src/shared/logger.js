const env = require("../config/env");

/**
 * Minimal structured logger (JSON in production, readable in development).
 * Avoid logging secrets, tokens, or full request bodies.
 */
function baseEntry(level, message, meta = {}) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    msg: message,
    env: env.nodeEnv,
    ...meta,
  };
  if (env.nodeEnv === "production") {
    return JSON.stringify(entry);
  }
  const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : "";
  return `[${entry.ts}] [${level.toUpperCase()}] ${message}${metaStr}`;
}

function info(message, meta) {
  console.log(baseEntry("info", message, meta));
}

function warn(message, meta) {
  console.warn(baseEntry("warn", message, meta));
}

function error(message, meta) {
  console.error(baseEntry("error", message, meta));
}

module.exports = { info, warn, error, baseEntry };
