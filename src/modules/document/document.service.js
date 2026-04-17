const fs = require("fs/promises");
const { createHash } = require("crypto");
const documentRepository = require("./document.repository");
const { AppError } = require("../../shared/errors");
const prisma = require("../../config/prisma");

function normalizeBigInt(value) {
  return JSON.parse(
    JSON.stringify(value, (_, v) => (typeof v === "bigint" ? v.toString() : v))
  );
}

class DocumentService {
  async upload(user, file) {
    if (!file) {
      throw new AppError("No file uploaded", 400, "FILE_REQUIRED");
    }

    const fileBuffer = await fs.readFile(file.path);
    const checksum = createHash("sha256").update(fileBuffer).digest("hex");

    const doc = await documentRepository.create({
      organizationId: user.organizationId,
      storageKey: file.filename,
      originalFileName: file.originalname,
      mimeType: file.mimetype,
      fileSizeBytes: BigInt(file.size),
      checksumSha256: checksum,
      uploadedByUserId: user.id,
    });

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "document.upload",
        entity_name: "document",
        entity_id: doc.id,
        new_values: {
          storage_key: doc.storage_key,
          original_file_name: doc.original_file_name,
        },
      },
    });

    return normalizeBigInt(doc);
  }

  async link(user, input) {
    const targetCount = [
      input.visitorId,
      input.interactionId,
      input.ctaId,
      input.candidateId,
    ].filter(Boolean).length;

    if (targetCount !== 1) {
      throw new AppError(
        "Link exactly one target entity",
        422,
        "INVALID_LINK_TARGET"
      );
    }

    const doc = await prisma.documents.findFirst({
      where: {
        id: input.documentId,
        organization_id: user.organizationId,
      },
    });

    if (!doc) {
      throw new AppError("Document not found", 404, "NOT_FOUND");
    }

    const link = await documentRepository.createLink(input);

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "document.link",
        entity_name: "document_link",
        entity_id: link.id,
        new_values: input,
      },
    });

    return normalizeBigInt(link);
  }
}

module.exports = new DocumentService();