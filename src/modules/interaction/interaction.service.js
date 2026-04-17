const interactionRepository = require("./interaction.repository");
const prisma = require("../../config/prisma");
const { AppError } = require("../../shared/errors");

class InteractionService {
  async create(user, input) {
    const visitor = await prisma.visitors.findFirst({
      where: {
        id: input.visitorId,
        organization_id: user.organizationId,
        deleted_at: null,
      },
    });

    if (!visitor) {
      throw new AppError("Visitor not found", 404, "NOT_FOUND");
    }

    const interaction = await interactionRepository.create(
      {
        organizationId: user.organizationId,
        visitorId: input.visitorId,
        capturedByUserId: user.id,
        mode: input.mode,
        notes: input.notes,
        intakeDurationSeconds: input.intakeDurationSeconds,
      },
      input.microActions || []
    );

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "interaction.create",
        entity_name: "interaction",
        entity_id: interaction.id,
        new_values: interaction,
      },
    });

    return interaction;
  }

  list(user, query) {
    return interactionRepository.list(user.organizationId, query);
  }
}

module.exports = new InteractionService();