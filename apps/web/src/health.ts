import { z } from "zod";
const health = z.object({ status: z.literal("ok") });
export async function checkHealth(request: typeof fetch = fetch) {
  try {
    const result = await request("/api/v1/health", {
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    return result.ok && health.safeParse(await result.json()).success;
  } catch {
    return false;
  }
}
