import test from "node:test";
import assert from "node:assert/strict";
import {
  prepararRegistroEstudo,
  salvarRegistroEstudo,
  listarHistoricoEstudos
} from "./historicoService.js";

test("prepararRegistroEstudo normaliza campos, aplica padroes e trata pontuacoes", () => {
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

  const padrao = prepararRegistroEstudo(null);
  assert.deepEqual(padrao, {
    modulo: "Modulo Demonstrativo",
    topico: "Simulacao Ficticia",
    pontuacao: 0,
    observacao: "Registro educativo ficticio"
  });

  const comPontuacaoValida = prepararRegistroEstudo({ pontuacao: 85 });
  assert.equal(comPontuacaoValida.pontuacao, 85);

  const comNaN = prepararRegistroEstudo({ pontuacao: Number.NaN });
  assert.equal(comNaN.pontuacao, 0);
});

test("salvarRegistroEstudo rejeita quando uid nao esta informado", async () => {
  await assert.rejects(
    () => salvarRegistroEstudo("", { modulo: "Teste" }),
    /Usuario nao autenticado para salvar historico/i
  );
});

test("listarHistoricoEstudos retorna lista vazia quando uid nao esta informado", async () => {
  const lista = await listarHistoricoEstudos("");
  assert.deepEqual(lista, []);
});