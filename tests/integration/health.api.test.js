const request = require("supertest");

describe("Health API", () => {
  beforeAll(() => {
    process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://test:test@localhost:5432/frm";
    process.env.JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || "test-access-secret";
    process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "test-refresh-secret";
  });

  test("GET /api/v1/health returns 200", async () => {
    const app = require("../../src/app");
    const response = await request(app).get("/api/v1/health");
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("ok");
  });
});
