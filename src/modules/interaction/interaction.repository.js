const prisma = require("../../config/prisma");

class InteractionRepository {
  create(data, microActions = []) {
    return prisma.interactions.create({
      data: {
        mode: data.mode,
        notes: data.notes,
        intake_duration_seconds: data.intakeDurationSeconds,

        organizations: {
          connect: { id: data.organizationId },
        },

        visitors: {
          connect: { id: data.visitorId },
        },

        users: {
          connect: { id: data.capturedByUserId },
        },

        interaction_micro_actions: {
          createMany: {
            data: microActions.map((actionCode) => ({
              action_code: actionCode,
            })),
          },
        },
      },
      include: {
        visitors: true,
        users: true,
        interaction_micro_actions: true,
      },
    });
  }

  list(organizationId, query) {
    return prisma.interactions.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        visitor_id: query.visitorId || undefined,
      },
      include: {
        visitors: true,
        interaction_micro_actions: true,
      },
      orderBy: {
        created_at: "desc",
      },
      take: query.limit || 50,
      skip: query.offset || 0,
    });
  }
}

module.exports = new InteractionRepository();