function calculateDueAt({ categoryCode, ctaTypeCode, now = new Date() }) {
  const categoryRules = {
    VC01: 72,
    VC02: 72,
    VC03: 48,
    VC04: 1,
    VC06: 24,
  };

  const ctaTypeRules = {
    C01: 24,
    C02: 72,
    C03: 48,
    C04: 1,
    C05: 168,
    C06: 24,
    C07: 336,
    C08: 24,
  };

  const hours = ctaTypeRules[ctaTypeCode] || categoryRules[categoryCode] || 24;
  return new Date(now.getTime() + hours * 60 * 60 * 1000);
}

function computeSlaState(dueAt, completedAt = null, now = new Date()) {
  const due = new Date(dueAt).getTime();
  const compareAt = completedAt ? new Date(completedAt).getTime() : now.getTime();
  if (compareAt > due + 24 * 60 * 60 * 1000) return "OVERDUE";
  if (compareAt >= due - 24 * 60 * 60 * 1000) return "AT_RISK";
  return "ON_TIME";
}

module.exports = { calculateDueAt, computeSlaState };
