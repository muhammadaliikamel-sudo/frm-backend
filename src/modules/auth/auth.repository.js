const prisma = require("../../config/prisma");

class AuthRepository {
  findUserByEmail(organizationId, email) {
    return prisma.users.findUnique({
      where: {
        organization_id_email: {
          organization_id: organizationId,
          email: email,
        },
      },
      include: {
        roles: {
          include: {
            role_permissions: {
              include: {
                permissions: true,
              },
            },
          },
        },
      },
    });
  }
}

module.exports = new AuthRepository();