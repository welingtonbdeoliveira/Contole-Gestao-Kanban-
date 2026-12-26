import Fastify from "fastify";
export function createApp() {
  const app = Fastify();
  app.get("/api/v1/health", async (_, reply) => {
    reply.header("Cache-Control", "no-store");
    return { status: "ok" };
  });
  app.setNotFoundHandler((_, reply) =>
    reply.code(404).send({ code: "NOT_FOUND" }),
  );
  return app;
}
