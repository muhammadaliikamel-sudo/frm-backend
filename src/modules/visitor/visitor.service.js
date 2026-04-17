const visitorRepository = require("./visitor.repository");
const prisma = require("../../config/prisma");
const { AppError } = require("../../shared/errors");

class VisitorService {
  async create(user, input) {
    const duplicate = await visitorRepository.findDuplicate(
      user.organizationId,
      input
    );

    if (duplicate) {
      throw new AppError("Duplicate visitor by email or mobile", 409, "VISITOR_DUPLICATE");
    }

    const visitor = await visitorRepository.create({
      organizationId: user.organizationId,
      createdByUserId: user.id,
      fullName: input.fullName,
      companyName: input.companyName,
      jobTitle: input.jobTitle,
      email: input.email,
      mobile: input.mobile,
      categoryCode: input.categoryCode,
      sourceCode: input.sourceCode,
      interestLevelCode: input.interestLevelCode,
      consentGiven: input.consentGiven,
      consentAt: input.consentGiven ? new Date() : null,
    });

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "visitor.create",
        entity_name: "visitor",
        entity_id: visitor.id,
        new_values: visitor,
      },
    });

    return visitor;
  }

  list(user, query) {
    return visitorRepository.list(user.organizationId, query);
  }

  async getById(user, visitorId) {
    console.log("Visitor ID:", visitorId);
    console.log("User Org:", user.organizationId);

    const visitor = await visitorRepository.findById(
      user.organizationId,
      visitorId
    );

    if (!visitor) {
      throw new AppError("Visitor not found", 404, "NOT_FOUND");
    }

    return visitor;
  }

  async update(user, visitorId, input) {
    const existing = await visitorRepository.findById(
      user.organizationId,
      visitorId
    );

    if (!existing) {
      throw new AppError("Visitor not found", 404, "NOT_FOUND");
    }

    const duplicate = await visitorRepository.findDuplicate(
      user.organizationId,
      input,
      visitorId
    );

    if (duplicate) {
      throw new AppError("Duplicate visitor by email or mobile", 409, "VISITOR_DUPLICATE");
    }

    const updated = await visitorRepository.update(
      user.organizationId,
      visitorId,
      input
    );

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "visitor.update",
        entity_name: "visitor",
        entity_id: updated.id,
        old_values: existing,
        new_values: updated,
      },
    });

    return updated;
  }
}

module.exports = new VisitorService();