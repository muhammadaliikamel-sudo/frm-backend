const bcrypt = require("bcryptjs");
const prisma = require("../../config/prisma");
const { AppError } = require("../../shared/errors");
const adminRepository = require("./admin.repository");

class AdminService {
  async createUser(actor, input) {
    const password_hash = await bcrypt.hash(input.password, 10);

    const user = await adminRepository.createUser({
      organization_id: actor.organizationId,
      full_name: input.fullName,
      email: input.email,
      password_hash,
      role_id: input.roleId,
    });

    await prisma.audit_logs.create({
      data: {
        organization_id: actor.organizationId,
        actor_user_id: actor.id,
        action: "admin.user.create",
        entity_name: "user",
        entity_id: user.id,
        new_values: {
          full_name: user.full_name,
          email: user.email,
          role_id: user.role_id,
        },
      },
    });

    return user;
  }

  listUsers(actor) {
    return adminRepository.listUsers(actor.organizationId);
  }

  async updateUser(actor, userId, input) {
    const existing = await adminRepository.findUser(actor.organizationId, userId);
    if (!existing) {
      throw new AppError("User not found", 404, "NOT_FOUND");
    }

    const updated = await adminRepository.updateUser(userId, {
      full_name: input.fullName ?? undefined,
      email: input.email ?? undefined,
      role_id: input.roleId ?? undefined,
      status: input.status ?? undefined,
    });

    await prisma.audit_logs.create({
      data: {
        organization_id: actor.organizationId,
        actor_user_id: actor.id,
        action: "admin.user.update",
        entity_name: "user",
        entity_id: updated.id,
        old_values: {
          full_name: existing.full_name,
          role_id: existing.role_id,
          status: existing.status,
        },
        new_values: {
          full_name: updated.full_name,
          role_id: updated.role_id,
          status: updated.status,
        },
      },
    });

    return updated;
  }

  async deleteUser(actor, userId) {
    const existing = await adminRepository.findUser(actor.organizationId, userId);
    if (!existing) {
      throw new AppError("User not found", 404, "NOT_FOUND");
    }

    await adminRepository.deleteUser(userId);

    await prisma.audit_logs.create({
      data: {
        organization_id: actor.organizationId,
        actor_user_id: actor.id,
        action: "admin.user.delete",
        entity_name: "user",
        entity_id: userId,
        old_values: {
          full_name: existing.full_name,
          email: existing.email,
        },
      },
    });

    return { id: userId };
  }

  listRoles() {
    return adminRepository.listRoles();
  }

  async lookups() {
    const [roles, permissions] = await Promise.all([
      adminRepository.listRoles(),
      prisma.permissions.findMany({
        orderBy: { code: "asc" },
      }),
    ]);

    return { roles, permissions };
  }
}

module.exports = new AdminService();