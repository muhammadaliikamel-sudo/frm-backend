const dashboardRepository = require("./dashboard.repository");

class DashboardService {
  async metrics(user) {
    const [totalVisitors, ctasByStatusRaw, categoryRaw] = await Promise.all([
      dashboardRepository.totalVisitors(user.organizationId),
      dashboardRepository.ctasByStatus(user.organizationId),
      dashboardRepository.categoryDistribution(user.organizationId),
    ]);

    return {
      totalVisitors,
      ctasByStatus: ctasByStatusRaw.map((row) => ({ status: row.status, count: row._count._all })),
      categoryDistribution: categoryRaw.map((row) => ({
        categoryCode: row.categoryCode,
        count: row._count._all,
      })),
    };
  }
}

module.exports = new DashboardService();
