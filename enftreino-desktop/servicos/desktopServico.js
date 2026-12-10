import {
  AVISO_EDUCATIVO_DESKTOP,
  DADOS_DESKTOP_DEMONSTRATIVOS
} from "../recursos/conteudoDesktop.js";

export function obterResumoDesktopDemonstrativo() {
  return {
    projeto: "EnfTreino",
    modulo: "enftreino-desktop",
    modo: "demonstrativo-educativo",
    avisoEducativo: AVISO_EDUCATIVO_DESKTOP,
    tituloAplicacao: DADOS_DESKTOP_DEMONSTRATIVOS.tituloAplicacao,
    totalSecoes: DADOS_DESKTOP_DEMONSTRATIVOS.secoesDisponiveis.length,
    paletaReferencia: DADOS_DESKTOP_DEMONSTRATIVOS.paletaReferencia,
    apoioIA: DADOS_DESKTOP_DEMONSTRATIVOS.apoioIA
  };
}

export function listarSecoesDesktop() {
  return [...DADOS_DESKTOP_DEMONSTRATIVOS.secoesDisponiveis];
}

export function selecionarSecaoDesktop(nomeSecao) {
  const secoes = listarSecoesDesktop();
  const secaoValida = secoes.includes(nomeSecao) ? nomeSecao : secoes[0];

  return {
    tituloAplicacao: DADOS_DESKTOP_DEMONSTRATIVOS.tituloAplicacao,
    secaoAtiva: secaoValida,
    avisoEducativo: AVISO_EDUCATIVO_DESKTOP,
    apoioIA: DADOS_DESKTOP_DEMONSTRATIVOS.apoioIA,
    paletaReferencia: DADOS_DESKTOP_DEMONSTRATIVOS.paletaReferencia
  };
}