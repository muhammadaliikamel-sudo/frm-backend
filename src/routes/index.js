const express = require("express");
const auth = require("../middleware/auth");
const { sendSuccess } = require("../shared/response");
const { pingDatabase } = require("../config/database");
const logger = require("../shared/logger");
const authRoutes = require("../modules/auth/auth.routes");
const visitorRoutes = require("../modules/visitor/visitor.routes");
const interactionRoutes = require("../modules/interaction/interaction.routes");
const ctaRoutes = require("../modules/cta/cta.routes");
const candidateRoutes = require("../modules/candidate/candidate.routes");
const auditRoutes = require("../modules/audit/audit.routes");
const documentRoutes = require("../modules/document/document.routes");
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");
const adminRoutes = require("../modules/admin/admin.routes");

const router = express.Router();

router.get("/health", (_req, res) => sendSuccess(res, { message: "Service healthy", data: { status: "ok" } }));

/** DB connectivity (no auth) — uses SELECT 1 via Prisma */
router.get("/health/db", async (_req, res) => {
  try {
    await pingDatabase();
    return res.status(200).json({ status: "ok", database: "connected" });
  } catch (err) {
    logger.warn("Database health check failed", { message: err.message });
    return res.status(503).json({
      status: "error",
      database: "disconnected",
      message: err.message || "Database unavailable",
    });
  }
});

router.use("/auth", authRoutes);

router.use(auth);
router.use("/visitors", visitorRoutes);
router.use("/interactions", interactionRoutes);
router.use("/ctas", ctaRoutes);
router.use("/candidates", candidateRoutes);
router.use("/documents", documentRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/admin", adminRoutes);
router.use("/audit-logs", auditRoutes);

module.exports = router;
