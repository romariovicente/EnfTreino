import { TEMA_MOBILE } from "../recursos/temaMobile.js";
import { DADOS_MOBILE_DEMONSTRATIVOS } from "../recursos/conteudoMobile.js";

export function obterConfiguracaoInicialMobile() {
  return {
    tema: TEMA_MOBILE,
    conteudo: DADOS_MOBILE_DEMONSTRATIVOS,
    abaInicial: "Início"
  };
}