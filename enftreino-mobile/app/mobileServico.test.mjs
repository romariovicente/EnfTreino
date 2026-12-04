import test from "node:test";
import assert from "node:assert/strict";
import { obterConfiguracaoInicialMobile } from "./AppMobile.js";
import { listarTelasMobile, selecionarAbaMobile } from "./mobileServico.js";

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

  const fallback = selecionarAbaMobile("Tela Inexistente");
  assert.equal(fallback.abaAtiva, "Início");
  assert.ok(fallback.avisoEducativo.includes("fictícios"));
});