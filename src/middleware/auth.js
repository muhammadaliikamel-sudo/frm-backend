const { verify, TokenExpiredError } = require("jsonwebtoken");
const env = require("../config/env");
const prisma = require("../config/prisma");
const { AppError } = require("../shared/errors");

async function auth(req, _res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized", 401, "UNAUTHORIZED"));
  }

  const token = header.substring(7).trim();

  try {
    const payload = verify(token, env.jwt.accessSecret);

    const user = await prisma.users.findFirst({
      where: {
        id: payload.sub,
        status: "ACTIVE",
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

    if (!user) {
      return next(new AppError("Unauthorized user", 401, "UNAUTHORIZED"));
    }

    req.user = {
      id: user.id,
      organizationId: user.organization_id,
      role: user.roles?.code || null,
      permissions:
        user.roles?.role_permissions?.map((rp) => rp.permissions?.code).filter(Boolean) || [],
    };

    return next();
  } catch (err) {
    if (err instanceof TokenExpiredError) {
      return next(new AppError("Access token expired", 401, "TOKEN_EXPIRED"));
    }

    return next(new AppError("Invalid token", 401, "INVALID_TOKEN"));
  }
}

module.exports = auth;