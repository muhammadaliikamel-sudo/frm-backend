const prisma = require("../../config/prisma");
const candidateRepository = require("./candidate.repository");
const { AppError } = require("../../shared/errors");
const documentService = require("../document/document.service");

function scoreJobMatch(jobRole, answersText) {
  const haystack = answersText.toLowerCase();
  const skills = Array.isArray(jobRole.requiredSkills) ? jobRole.requiredSkills : [];

  if (!skills.length) return 50;

  const matched = skills.filter((s) =>
    haystack.includes(String(s).toLowerCase())
  ).length;

  return Math.min(100, Math.round((matched / skills.length) * 100));
}

class CandidateService {
  async create(user, input) {
    const visitor = await prisma.visitors.findFirst({
      where: {
        id: input.visitorId,
        organization_id: user.organizationId,
        deleted_at: null,
      },
    });

    if (!visitor) {
      throw new AppError("Visitor not found", 404, "NOT_FOUND");
    }

    const roles = await prisma.job_roles.findMany({
      where: {
        organization_id: user.organizationId,
        is_active: true,
      },
    });

    const answersBlob = (input.responses || [])
      .map((r) => r.answerText || "")
      .join(" ");

    const scores = roles
      .map((role) => ({
        jobRoleId: role.id,
        matchScore: scoreJobMatch(role, answersBlob),
      }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 3);

    const candidate = await candidateRepository.create({
      organizationId: user.organizationId,
      visitorId: input.visitorId,
      status: "NEW",
      autoMatchScore: scores[0]?.matchScore || 0,
      notes: input.notes,
      responses: {
        createMany: {
          data: (input.responses || []).map((r) => ({
            question_code: r.questionCode,
            answer_text: r.answerText || null,
          })),
        },
      },
      matches: {
        createMany: {
          data: scores.map((s, i) => ({
            job_role_id: s.jobRoleId,
            match_score: s.matchScore,
            is_top_recommendation: i === 0,
          })),
        },
      },
    });

    if (input.resumeDocumentId) {
      await prisma.document_links.create({
        data: {
          document_id: input.resumeDocumentId,
          candidate_id: candidate.id,
        },
      });
    }

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "candidate.create",
        entity_name: "candidate",
        entity_id: candidate.id,
        new_values: {
          visitor_id: candidate.visitor_id,
          auto_match_score: candidate.auto_match_score,
        },
      },
    });

    return candidate;
  }

  list(user) {
    return candidateRepository.list(user.organizationId);
  }

  async uploadResume(user, candidateId, file) {
    const candidate = await prisma.candidates.findFirst({
      where: {
        id: candidateId,
        organization_id: user.organizationId,
        deleted_at: null,
      },
    });

    if (!candidate) {
      throw new AppError("Candidate not found", 404, "NOT_FOUND");
    }

    const doc = await documentService.upload(user, file);

    const link = await prisma.document_links.create({
      data: {
        document_id: doc.id,
        candidate_id: candidate.id,
      },
    });

    await prisma.audit_logs.create({
      data: {
        organization_id: user.organizationId,
        actor_user_id: user.id,
        action: "candidate.resume.upload",
        entity_name: "candidate",
        entity_id: candidate.id,
        new_values: {
          document_id: doc.id,
          candidate_id: candidate.id,
        },
      },
    });

    return { document: doc, link };
  }
}

module.exports = new CandidateService();