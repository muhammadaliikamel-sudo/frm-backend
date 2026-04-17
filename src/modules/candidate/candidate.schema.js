const { z } = require("zod");

const createCandidateSchema = z.object({
  visitorId: z.string().uuid(),
  notes: z.string().optional(),
  resumeDocumentId: z.string().uuid().optional(),
  responses: z
    .array(
      z.object({
        questionCode: z.string().min(1),
        answerText: z.string().optional(),
      })
    )
    .optional(),
});

module.exports = { createCandidateSchema };
