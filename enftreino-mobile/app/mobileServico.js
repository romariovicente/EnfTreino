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