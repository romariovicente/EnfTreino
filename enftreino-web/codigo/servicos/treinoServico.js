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

export function limparChecklistMarcado() {
  salvarChecklistMarcado([]);
  return [];
}

export function alternarItemChecklist(itensMarcados = [], itemId) {
  const base = Array.isArray(itensMarcados) ? [...new Set(itensMarcados.filter(Boolean))] : [];
  if (!itemId) {
    return base;
  }
  if (base.includes(itemId)) {
    return base.filter((id) => id !== itemId);
  }
  return [...base, itemId];
}

export function calcularProgressoChecklist(itensMarcados = [], totalItens = LISTA_VERIFICACAO_PLANTAO.length) {
  const totalValido = Number.isFinite(totalItens) && totalItens > 0 ? totalItens : 0;
  const unicosMarcados = Array.isArray(itensMarcados)
    ? [...new Set(itensMarcados.filter(Boolean))].length
    : 0;
  const concluidos = Math.min(unicosMarcados, totalValido);
  const percentual = totalValido > 0 ? Math.round((concluidos / totalValido) * 100) : 0;

  return {
    concluidos,
    total: totalValido,
    percentual
  };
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