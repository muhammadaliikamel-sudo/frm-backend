const auditRepository = require("./audit.repository");

class AuditService {
  list(user, limit) {
    return auditRepository.listByOrg(user.organizationId, limit);
  }
}

module.exports = new AuditService();
