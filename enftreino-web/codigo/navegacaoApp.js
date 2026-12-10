const NOME_TELA_IA = "EnfTreino I.A";
const ABAS_PRINCIPAIS = new Set(["Início", "Praticar", "Progresso", NOME_TELA_IA]);

export function mapearTelaParaAba(nomeTela) {
  if (nomeTela === "Simulação") return "Praticar";
  if (nomeTela === "Meu progresso") return "Progresso";
  if (ABAS_PRINCIPAIS.has(nomeTela)) return nomeTela;
  return null;
}

export function resolverTelaPorAba(aba) {
  if (aba === "Praticar") return "Simulação";
  if (aba === "Progresso") return "Meu progresso";
  return aba || "Início";
}