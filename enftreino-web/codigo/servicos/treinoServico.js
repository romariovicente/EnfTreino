import {
  LISTA_VERIFICACAO_PLANTAO,
  OPCOES_SIMULACAO_PLANTAO,
  PERGUNTAS_QUESTIONARIO,
  ITENS_FAVORITOS_INICIAIS
} from "../dados/dadosConteudo.js";

const CHAVE_CHECKLIST = "enftreino_checklist_demonstrativo";

export function obterChecklistPlantao() {
  return LISTA_VERIFICACAO_PLANTAO;
}

export function carregarChecklistMarcado() {
  try {
    const salvo = localStorage.getItem(CHAVE_CHECKLIST);
    return salvo ? JSON.parse(salvo) : [];
  } catch {
    return [];
  }
}

export function salvarChecklistMarcado(itens) {
  try {
    localStorage.setItem(CHAVE_CHECKLIST, JSON.stringify(itens));
  } catch {
    // Ignora falhas de armazenamento local no modo demonstrativo
  }
}

export function obterOpcoesSimulacao() {
  return OPCOES_SIMULACAO_PLANTAO;
}

export function obterPerguntasQuestionario() {
  return PERGUNTAS_QUESTIONARIO;
}

export function obterFavoritos() {
  return ITENS_FAVORITOS_INICIAIS;
}