import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna o status do servidor e do banco", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  const body = await response.json();

  expect(response.status).toBe(200);

  // updated_at precisa ser uma data ISO 8601 válida.
  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);

  // Valores vindos do Postgres de verdade, definido em infra/compose.yaml.
  expect(body.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    // Ao menos a conexão usada pela própria consulta do status.
    opened_connections: expect.any(Number),
  });
  expect(body.dependencies.database.opened_connections).toBeGreaterThanOrEqual(
    1,
  );
});

// ERRO PROPOSITAL: teste sem expect, deve ser barrado pelo ESLint.
test("GET /api/v1/status responde", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
