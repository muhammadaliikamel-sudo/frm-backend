const { z } = require("zod");

const loginSchema = z.object({
  organizationId: z.string().uuid(),
  email: z.string().email(),
  password: z.string().min(8),
});

module.exports = { loginSchema };
