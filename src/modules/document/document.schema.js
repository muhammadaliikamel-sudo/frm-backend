const { z } = require("zod");

const linkDocumentSchema = z.object({
  documentId: z.string().uuid(),
  visitorId: z.string().uuid().optional(),
  interactionId: z.string().uuid().optional(),
  ctaId: z.string().uuid().optional(),
  candidateId: z.string().uuid().optional(),
});

module.exports = { linkDocumentSchema };
