const prisma = require("../../config/prisma");

class CandidateRepository {
  create(data) {
    return prisma.candidates.create({
      data: {
        status: data.status,
        notes: data.notes,
        auto_match_score: data.autoMatchScore,

        organizations: {
          connect: { id: data.organizationId },
        },

        visitors: {
          connect: { id: data.visitorId },
        },

        candidate_responses: data.responses
          ? {
              createMany: {
                data: data.responses.createMany.data,
              },
            }
          : undefined,

        candidate_job_matches: data.matches
          ? {
              createMany: {
                data: data.matches.createMany.data,
              },
            }
          : undefined,
      },
      include: {
        candidate_job_matches: true,
        candidate_responses: true,
        visitors: true,
      },
    });
  }

  list(organizationId) {
    return prisma.candidates.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
      },
      include: {
        visitors: true,
        candidate_job_matches: {
          orderBy: {
            match_score: "desc",
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    });
  }
}

module.exports = new CandidateRepository();