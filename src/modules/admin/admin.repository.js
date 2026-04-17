const prisma = require("../../config/prisma");

class AdminRepository {
  createUser(data) {
    return prisma.users.create({
      data,
      include: {
        roles: true,
      },
    });
  }

  listUsers(organizationId) {
    return prisma.users.findMany({
      where: {
        organization_id: organizationId,
      },
      include: {
        roles: true,
      },
      orderBy: {
        created_at: "desc",
      },
    });
  }

  findUser(organizationId, id) {
    return prisma.users.findFirst({
      where: {
        id,
        organization_id: organizationId,
      },
      include: {
        roles: true,
      },
    });
  }

  updateUser(id, data) {
    return prisma.users.update({
      where: { id },
      data,
      include: {
        roles: true,
      },
    });
  }

  deleteUser(id) {
    return prisma.users.delete({
      where: { id },
    });
  }

  listRoles() {
    return prisma.roles.findMany({
      include: {
        role_permissions: {
          include: {
            permissions: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
  }
}

module.exports = new AdminRepository();