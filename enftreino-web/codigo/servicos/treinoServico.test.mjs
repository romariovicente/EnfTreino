import test from "node:test";
import assert from "node:assert/strict";
import {
  DADOS_DEMONSTRATIVOS,
  LISTA_VERIFICACAO_PLANTAO,
  OPCOES_SIMULACAO_PLANTAO,
  PERGUNTAS_QUESTIONARIO
} from "../dados/dadosConteudo.js";
import { obterFavoritos, calcularProgressoChecklist, salvarChecklistMarcado, carregarChecklistMarcado, limparChecklistMarcado, alternarItemChecklist } from "./treinoServico.js";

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

test("calcularProgressoChecklist calcula percentual, limita ao total e ignora duplicatas e inválidos", () => {
  const resultado = calcularProgressoChecklist(["item-1", "item-1", "", null, "item-2"], 4);
  assert.deepEqual(resultado, {
    concluidos: 2,
    total: 4,
    percentual: 50
  });

  const acimaDoTotal = calcularProgressoChecklist(["a", "b", "c", "d", "e"], 3);
  assert.deepEqual(acimaDoTotal, {
    concluidos: 3,
    total: 3,
    percentual: 100
  });

  const vazio = calcularProgressoChecklist([], 0);
  assert.deepEqual(vazio, {
    concluidos: 0,
    total: 0,
    percentual: 0
  });
});

test("salvarChecklistMarcado e carregarChecklistMarcado persistem e tratam JSON inválido", () => {
  const memoria = new Map();
  globalThis.localStorage = {
    getItem: (chave) => (memoria.has(chave) ? memoria.get(chave) : null),
    setItem: (chave, valor) => memoria.set(chave, String(valor))
  };

  salvarChecklistMarcado(["item-1", "item-2"]);
  assert.deepEqual(carregarChecklistMarcado(), ["item-1", "item-2"]);

  memoria.set("enftreino_checklist_demonstrativo", "{json-invalido");
  assert.deepEqual(carregarChecklistMarcado(), []);
});

test("limparChecklistMarcado redefine o armazenamento demonstrativo para lista vazia", () => {
  const memoria = new Map();
  globalThis.localStorage = {
    getItem: (chave) => (memoria.has(chave) ? memoria.get(chave) : null),
    setItem: (chave, valor) => memoria.set(chave, String(valor))
  };

  memoria.set("enftreino_checklist_demonstrativo", JSON.stringify(["item-1"]));
  const limpado = limparChecklistMarcado();
  assert.deepEqual(limpado, []);
  assert.equal(memoria.get("enftreino_checklist_demonstrativo"), "[]");
});
test("alternarItemChecklist marca, desmarca sem mutar original e ignora itemId vazio", () => {
  const original = ["item-1"];
  const marcado = alternarItemChecklist(original, "item-2");
  assert.deepEqual(original, ["item-1"]);
  assert.deepEqual(marcado, ["item-1", "item-2"]);

  const desmarcado = alternarItemChecklist(marcado, "item-1");
  assert.deepEqual(desmarcado, ["item-2"]);

  assert.deepEqual(alternarItemChecklist(marcado, ""), ["item-1", "item-2"]);
});