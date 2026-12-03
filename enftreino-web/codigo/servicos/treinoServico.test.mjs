import test from "node:test";
import assert from "node:assert/strict";
import {
  DADOS_DEMONSTRATIVOS,
  LISTA_VERIFICACAO_PLANTAO,
  OPCOES_SIMULACAO_PLANTAO,
  PERGUNTAS_QUESTIONARIO
} from "../dados/dadosConteudo.js";
import { obterFavoritos } from "./treinoServico.js";

test("aviso educativo indica uso demonstrativo e cenários fictícios", () => {
  assert.ok(DADOS_DEMONSTRATIVOS.avisoEducativo.includes("educativo"));
  assert.ok(DADOS_DEMONSTRATIVOS.avisoEducativo.includes("fictícios"));
});

test("favoritos possuem categorias compatíveis com os filtros da tela", () => {
  const favoritos = obterFavoritos();
  const categoriasValidas = new Set([
    "Comunicação na prática",
    "Lista de verificação",
    "Questionário"
  ]);

  assert.ok(favoritos.length > 0);
  for (const item of favoritos) {
    assert.ok(categoriasValidas.has(item.categoria), `Categoria inesperada: ${item.categoria}`);
  }
});

test("checklist, simulação e questionário possuem dados educativos válidos", () => {
  assert.ok(LISTA_VERIFICACAO_PLANTAO.some((item) => item.includes("Pendências")));
  assert.equal(OPCOES_SIMULACAO_PLANTAO.filter((op) => op.correta).length, 1);
  assert.ok(PERGUNTAS_QUESTIONARIO.length >= 2);
});