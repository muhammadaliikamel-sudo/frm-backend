const prisma = require("../../config/prisma");

class DocumentRepository {
  create(data) {
    return prisma.documents.create({
      data: {
        organization_id: data.organizationId,
        storage_key: data.storageKey,
        original_file_name: data.originalFileName,
        mime_type: data.mimeType,
        file_size_bytes: data.fileSizeBytes,
        checksum_sha256: data.checksumSha256,
        uploaded_by_user_id: data.uploadedByUserId,
      },
    });
  }

  createLink(data) {
    return prisma.document_links.create({
      data: {
        document_id: data.documentId,
        visitor_id: data.visitorId || null,
        interaction_id: data.interactionId || null,
        cta_id: data.ctaId || null,
        candidate_id: data.candidateId || null,
      },
    });
  }
}

module.exports = new DocumentRepository();