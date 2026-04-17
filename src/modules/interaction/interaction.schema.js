const { z } = require("zod");

const createInteractionSchema = z.object({
  visitorId: z.string().uuid(),
  mode: z.enum(["INBOUND", "OUTBOUND", "SELF_PACED"]),
  notes: z.string().optional(),
  intakeDurationSeconds: z.number().int().nonnegative().optional(),
  microActions: z.array(z.string()).max(20).optional(),
});

const listInteractionsSchema = z.object({
  visitorId: z.string().uuid().optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

module.exports = { createInteractionSchema, listInteractionsSchema };
