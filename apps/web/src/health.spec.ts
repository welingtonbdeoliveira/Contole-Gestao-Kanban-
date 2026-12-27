import { it, expect } from "vitest";
import { checkHealth } from "./health";
it("confirma a resposta da API", async () =>
  expect(await checkHealth(async () => Response.json({ status: "ok" }))).toBe(
    true,
  ));
it.each([
  () => Response.json({ status: "ok" }, { status: 500 }),
  () => Response.json({ status: "erro" }),
  () => new Response("html"),
  () => {
    throw Error();
  },
])("sinaliza indisponibilidade ou resposta inválida", async (reply) =>
  expect(await checkHealth(async () => reply())).toBe(false),
);
