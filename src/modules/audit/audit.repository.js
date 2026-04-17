const prisma = require("../../config/prisma");

class AuditRepository {
  listByOrg(organizationId, limit = 100) {
    return prisma.audit_logs.findMany({
      where: {
        organization_id: organizationId,
      },
      orderBy: {
        created_at: "desc",
      },
      take: limit,
    });
  }
}

module.exports = new AuditRepository();