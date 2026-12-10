import { obterConfiguracaoInicialMobile } from "./AppMobile.js";

export function listarTelasMobile() {
  const { conteudo } = obterConfiguracaoInicialMobile();
  return [...conteudo.telasPrincipais];
}

export function selecionarAbaMobile(nomeAba) {
  const config = obterConfiguracaoInicialMobile();
  const telas = config.conteudo.telasPrincipais;
  const abaValida = telas.includes(nomeAba) ? nomeAba : config.abaInicial;

  return {
    tituloApp: config.conteudo.tituloApp,
    abaAtiva: abaValida,
    avisoEducativo: config.conteudo.avisoEducativo,
    corPrincipal: config.tema.cores.principal,
    corComplementar: config.tema.cores.complementar
  };
}

export function obterResumoEstudoMobile() {
  const { conteudo, tema } = obterConfiguracaoInicialMobile();
  return {
    tituloApp: conteudo.tituloApp,
    totalTelas: conteudo.telasPrincipais.length,
    dicaRapida: conteudo.dicaRapida,
    apoioIA: conteudo.apoioIA,
    avisoEducativo: conteudo.avisoEducativo,
    corPrincipal: tema.cores.principal
  };
}

export function buscarTelasMobile(termoBusca = "") {
  const termoNormalizado = String(termoBusca || "").trim().toLowerCase();
  const telas = listarTelasMobile();
  if (!termoNormalizado) {
    return telas;
  }
  return telas.filter((tela) => tela.toLowerCase().includes(termoNormalizado));
}