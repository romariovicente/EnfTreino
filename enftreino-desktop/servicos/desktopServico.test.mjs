import test from "node:test";
import assert from "node:assert/strict";
import { obterResumoDesktopDemonstrativo } from "./desktopServico.js";
import { DADOS_DESKTOP_DEMONSTRATIVOS } from "../recursos/conteudoDesktop.js";

test("resumo desktop mantém aviso educativo e dados fictícios", () => {
  const resumo = obterResumoDesktopDemonstrativo();
  assert.equal(resumo.projeto, "EnfTreino");
  assert.equal(resumo.modulo, "enftreino-desktop");
  assert.equal(resumo.modo, "demonstrativo-educativo");
  assert.ok(resumo.avisoEducativo.includes("educativo"));
  assert.ok(resumo.avisoEducativo.includes("fictícios"));
});

test("seçóes e paleta em azul/verde-água/branco estão alinhadas", () => {
  const resumo = obterResumoDesktopDemonstrativo();
  assert.equal(resumo.totalSecoes, 8);
  assert.ok(DADOS_DESKTOP_DEMONSTRATIVOS.secoesDisponiveis.includes("Lista de verificação"));
  assert.equal(resumo.paletaReferencia.principal, "#0f4c5c");
  assert.equal(resumo.paletaReferencia.complementar, "#14b8a6");
  assert.equal(resumo.paletaReferencia.fundo, "#f8fafc");
});