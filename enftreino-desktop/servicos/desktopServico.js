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
    paletaReferencia: DADOS_DESKTOP_DEMONSTRATIVOS.paletaReferencia
  };
}