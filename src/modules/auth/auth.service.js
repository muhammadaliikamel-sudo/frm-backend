const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const env = require("../../config/env");
const { AppError } = require("../../shared/errors");
const authRepository = require("./auth.repository");

class AuthService {
  async login(input) {
    const user = await authRepository.findUserByEmail(
      input.organizationId,
      input.email
    );

    if (!user) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }
    
    if (user.status !== "ACTIVE") {
      throw new AppError("User is inactive", 401, "USER_INACTIVE");
    }
    
    const ok = await bcrypt.compare(input.password, user.password_hash);
    
    if (!ok) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }
    const roleCode = user.roles?.code || null;
    const permissions =
      user.roles?.role_permissions?.map((rp) => rp.permissions?.code).filter(Boolean) || [];

    const accessToken = jwt.sign(
      {
        role: roleCode,
        org: user.organization_id,
        userId: user.id, 
      },
      env.jwt.accessSecret,
      {
        subject: user.id,
        expiresIn: env.jwt.accessTtl,
      }
    );

    const refreshToken = jwt.sign(
      {
        org: user.organization_id,
      },
      env.jwt.refreshSecret,
      {
        subject: user.id,
        expiresIn: env.jwt.refreshTtl,
      }
    );

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: roleCode,
        permissions,
      },
    };
  }
}

module.exports = new AuthService();