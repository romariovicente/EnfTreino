import test from "node:test";
import assert from "node:assert/strict";
import { mapearTelaParaAba, resolverTelaPorAba } from "./navegacaoApp.js";

test("mapearTelaParaAba sincroniza telas principais e secundarias com a barra inferior", () => {
  assert.equal(mapearTelaParaAba("Início"), "Início");
  assert.equal(mapearTelaParaAba("Simulação"), "Praticar");
  assert.equal(mapearTelaParaAba("Meu progresso"), "Progresso");
  assert.equal(mapearTelaParaAba("EnfTreino I.A"), "EnfTreino I.A");
  assert.equal(mapearTelaParaAba("Perfil"), null);
});

test("resolverTelaPorAba converte abas inferiores para a tela correspondente", () => {
  assert.equal(resolverTelaPorAba("Praticar"), "Simulação");
  assert.equal(resolverTelaPorAba("Progresso"), "Meu progresso");
  assert.equal(resolverTelaPorAba("EnfTreino I.A"), "EnfTreino I.A");
  assert.equal(resolverTelaPorAba(""), "Início");
});