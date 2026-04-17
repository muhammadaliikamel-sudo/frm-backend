const prisma = require("../../config/prisma");

class VisitorRepository {
  create(data) {
    return prisma.visitors.create({
      data: {
        organization_id: data.organizationId,
        created_by_user_id: data.createdByUserId,
        full_name: data.fullName,
        company_name: data.companyName,
        job_title: data.jobTitle,
        email: data.email,
        mobile: data.mobile,
        category_code: data.categoryCode,
        source_code: data.sourceCode,
        interest_level_code: data.interestLevelCode,
        consent_given: data.consentGiven ?? false,
        consent_at: data.consentAt ?? null,
      },
    });
  }

  list(organizationId, query) {
    return prisma.visitors.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        category_code: query.categoryCode || undefined,
      },
      orderBy: { created_at: "desc" },
      take: query.limit || 50,
      skip: query.offset || 0,
    });
  }

  findById(organizationId, id) {
    if (!id) throw new Error("Visitor ID is required");

    return prisma.visitors.findFirst({
      where: {
        id: String(id),
        organization_id: String(organizationId),
        deleted_at: null,
      },
    });
  }

  async update(organizationId, id, data) {
    const result = await prisma.visitors.updateMany({
      where: {
        id: String(id),
        organization_id: String(organizationId),
        deleted_at: null,
      },
      data: {
        full_name: data.fullName,
        company_name: data.companyName,
        job_title: data.jobTitle,
        email: data.email,
        mobile: data.mobile,
        category_code: data.categoryCode,
        source_code: data.sourceCode,
        interest_level_code: data.interestLevelCode,
        consent_given: data.consentGiven,
        consent_at: data.consentAt,
      },
    });

    if (result.count === 0) return null;

    return prisma.visitors.findUnique({
      where: { id: String(id) },
    });
  }

  findDuplicate(organizationId, payload, excludeId) {
    const or = [];

    if (payload.email) or.push({ email: payload.email });
    if (payload.mobile) or.push({ mobile: payload.mobile });

    if (!or.length) return null;

    return prisma.visitors.findFirst({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        id: excludeId ? { not: excludeId } : undefined,
        OR: or,
      },
    });
  }
}

module.exports = new VisitorRepository();