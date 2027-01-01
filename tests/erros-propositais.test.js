import { expect, test, vi } from "vitest";

// Arquivo temporário: os três erros abaixo são propositais, para provar que o
// CI os bloqueia. Será removido antes do merge.

// 1. Mock do banco.
vi.mock("../infra/database.js");

test("tem uma variável não usada", () => {
  // 2. Variável não usada.
  const naoUsada = 1;

  expect(true).toBe(true);
});

test("tem um expect que nunca é executado", () => {
  // 3. A lista vazia faz o callback nunca rodar.
  [].forEach((item) => {
    expect(item).toBe("nunca executado");
  });
});
