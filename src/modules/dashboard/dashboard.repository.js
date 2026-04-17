const prisma = require("../../config/prisma");

class DashboardRepository {
  totalVisitors(organizationId) {
    return prisma.visitors.count({
      where: {
        organization_id: organizationId,
        deleted_at: null,
      },
    });
  }

  ctasByStatus(organizationId) {
    return prisma.ctas.groupBy({
      by: ["status"],
      where: {
        organization_id: organizationId,
        deleted_at: null,
      },
      _count: {
        _all: true,
      },
    });
  }

  categoryDistribution(organizationId) {
    return prisma.visitors.groupBy({
      by: ["category_code"],
      where: {
        organization_id: organizationId,
        deleted_at: null,
      },
      _count: {
        _all: true,
      },
    });
  }
}

module.exports = new DashboardRepository();