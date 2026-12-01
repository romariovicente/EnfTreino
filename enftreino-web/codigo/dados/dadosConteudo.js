export const LISTA_VERIFICACAO_PLANTAO = [
  "Identificação e localização do leito (cenário fictício)",
  "Alterações relevantes observadas no plantão",
  "Cuidados e orientações realizados",
  "Pendências para acompanhamento da equipe",
  "Esclarecimento de dúvidas antes de encerrar"
];

export const OPCOES_SIMULACAO_PLANTAO = [
  { id: "A", texto: "Presumir que a informação está completa.", correta: false },
  { id: "B", texto: "Solicitar esclarecimentos objetivos de forma respeitosa.", correta: true },
  { id: "C", texto: "Deixar para perguntar apenas no dia seguinte.", correta: false }
];

export const PERGUNTAS_QUESTIONARIO = [
  {
    enunciado: "Qual atitude apoia uma comunicação mais clara durante a passagem de plantão?",
    opcoes: [
      "Confirmar os pontos principais e esclarecer dúvidas imediatamente.",
      "Resumir sem citar pendências relevantes.",
      "Assumir que tudo ficou subentendido sem perguntar."
    ],
    correta: 0
  },
  {
    enunciado: "Qual é a finalidade educativa das simulações no EnfTreino?",
    opcoes: [
      "Utilizar cenários e personagens fictícios para treinar tomada de decisão.",
      "Substituir a orientação presencial dos professores.",
      "Armazenar dados reais de pacientes."
    ],
    correta: 0
  }
];

export const ITENS_FAVORITOS_INICIAIS = [
  { id: 1, titulo: "Comunicação clara na equipe", categoria: "Dicas" },
  { id: 2, titulo: "Passagem de plantão — Conferência inicial", categoria: "Checklists" },
  { id: 3, titulo: "Cenário fictício: Informação incompleta", categoria: "Simulações" }
];