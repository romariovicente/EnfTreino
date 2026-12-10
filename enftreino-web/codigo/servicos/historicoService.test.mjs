import test from "node:test";
import assert from "node:assert/strict";
import { prepararRegistroEstudo, salvarRegistroEstudo } from "./historicoService.js";

test("prepararRegistroEstudo normaliza campos e trata pontuacoes invalidas", () => {
  const normalizado = prepararRegistroEstudo({
    modulo: "  Passagem de plantao  ",
    topico: "   ",
    pontuacao: -25,
    observacao: "  Cenario ficticio  "
  });

  assert.equal(normalizado.modulo, "Passagem de plantao");
  assert.equal(normalizado.topico, "Simulacao Ficticia");
  assert.equal(normalizado.pontuacao, 0);
  assert.equal(normalizado.observacao, "Cenario ficticio");

  const comNaN = prepararRegistroEstudo({ pontuacao: Number.NaN });
  assert.equal(comNaN.pontuacao, 0);
});

test("salvarRegistroEstudo rejeita quando uid nao esta informado", async () => {
  await assert.rejects(
    () => salvarRegistroEstudo("", { modulo: "Teste" }),
    /Usuario nao autenticado para salvar historico/i
  );
});