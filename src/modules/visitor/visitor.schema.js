const { z } = require("zod");

const createVisitorSchema = z.object({
  fullName: z.string().min(2),
  companyName: z.string().optional(),
  jobTitle: z.string().optional(),
  email: z.string().email().optional(),
  mobile: z.string().optional(),
  categoryCode: z.string().min(2),
  sourceCode: z.string().min(2),
  interestLevelCode: z.string().optional(),
  consentGiven: z.boolean().default(false),
});

const updateVisitorSchema = createVisitorSchema.partial().extend({
  fullName: z.string().min(2).optional(),
});

const visitorQuerySchema = z.object({
  categoryCode: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

module.exports = { createVisitorSchema, updateVisitorSchema, visitorQuerySchema };
