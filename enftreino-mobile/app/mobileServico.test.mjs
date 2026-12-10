import test from "node:test";
import assert from "node:assert/strict";
import { obterConfiguracaoInicialMobile } from "./AppMobile.js";
import {
  listarTelasMobile,
  selecionarAbaMobile,
  obterResumoEstudoMobile,
  buscarTelasMobile
} from "./mobileServico.js";

test("configuração inicial mobile mantém aviso educativo e cores em azul/verde-água".replace("e", ""), () => {
  const config = obterConfiguracaoInicialMobile();
  assert.equal(config.abaInicial, "Início");
  assert.ok(config.conteudo.avisoEducativo.includes("educativo"));
  assert.ok(config.conteudo.avisoEducativo.includes("fictícios"));
  assert.equal(config.tema.cores.principal, "#0f4c5c");
  assert.equal(config.tema.cores.complementar, "#14b8a6");
});

test("selecionarAbaMobile valida telas e retorna aba inicial em caso inválido", () => {
  const telas = listarTelasMobile();
  assert.ok(telas.includes("Lista de verificação"));

  const ativa = selecionarAbaMobile("Simulação");
  assert.equal(ativa.abaAtiva, "Simulação");
  assert.ok(ativa.avisoEducativo.includes("educativo"));

  const fallback = selecionarAbaMobile("Tela Inexistente");
  assert.equal(fallback.abaAtiva, "Início");
  assert.ok(fallback.avisoEducativo.includes("fictícios"));
});

test("obterResumoEstudoMobile retorna dica rapida e orientacao do EnfTreino IA", () => {
  const resumo = obterResumoEstudoMobile();
  assert.equal(resumo.totalTelas, 8);
  assert.ok(resumo.dicaRapida?.titulo);
  assert.ok(resumo.apoioIA?.orientacao.includes("cenários fictícios"));
});

test("buscarTelasMobile filtra telas por termo e retorna todas quando vazio", () => {
  assert.equal(buscarTelasMobile("").length, 8);
  assert.equal(buscarTelasMobile("   ").length, 8);
  const filtradas = buscarTelasMobile("plantão");
  assert.equal(filtradas.length, 0);
  const simulacao = buscarTelasMobile("Simulação");
  assert.deepEqual(simulacao, ["Simulação"]);
  const parcial = buscarTelasMobile("Questionário");
  assert.deepEqual(parcial, ["Questionário"]);
});