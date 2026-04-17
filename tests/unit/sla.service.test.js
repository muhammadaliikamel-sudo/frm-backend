const { computeSlaState } = require("../../src/shared/sla");

describe("SLA logic", () => {
  test("returns ON_TIME when far from due date", () => {
    const now = new Date("2026-01-01T00:00:00.000Z");
    const dueAt = new Date("2026-01-03T00:00:00.000Z");
    expect(computeSlaState(dueAt, null, now)).toBe("ON_TIME");
  });

  test("returns AT_RISK in 24h window before due", () => {
    const now = new Date("2026-01-02T12:00:00.000Z");
    const dueAt = new Date("2026-01-03T00:00:00.000Z");
    expect(computeSlaState(dueAt, null, now)).toBe("AT_RISK");
  });

  test("returns OVERDUE when 24h beyond due", () => {
    const now = new Date("2026-01-05T01:00:00.000Z");
    const dueAt = new Date("2026-01-03T00:00:00.000Z");
    expect(computeSlaState(dueAt, null, now)).toBe("OVERDUE");
  });
});
