import { it, expect } from "vitest";
import { createApp } from "./app.js";
const path = "/api/v1/health";
it("GF-000 responde de forma estável sem expor detalhes internos", async () => {
  const app = createApp();
  try {
    for (const url of [path, path + "?token=sintetico"]) {
      const response = await app.inject({ method: "GET", url });
      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({ status: "ok" });
      expect(response.headers["cache-control"]).toBe("no-store");
    }
  } finally {
    await app.close();
  }
});
it.each([
  ["POST", path],
  ["GET", "/privado/sintetico"],
] as const)(
  "GF-000 rejeita %s %s sem refletir a entrada",
  async (method, url) => {
    const app = createApp();
    try {
      const response = await app.inject({ method, url });
      expect(response.statusCode).toBe(404);
      expect(response.json()).toEqual({ code: "NOT_FOUND" });
    } finally {
      await app.close();
    }
  },
);
