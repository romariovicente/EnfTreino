export const AVISO_EDUCATIVO =
  "Ambiente exclusivamente educativo com cenários fictícios. Não substitui aulas, supervisão docente nem protocolos institucionais.";

export const TELAS_ENFTREINO = [
  "Abertura",
  "Início",
  "Comunicação na prática",
  "Lista de verificação",
  "Simulação",
  "Questionário",
  "Meu progresso",
  "Favoritos",
  "Perfil",
  "Sobre o projeto"
];

export const ESTUDANTE_DEMONSTRATIVO = {
  nome: "Estudante Demonstrativo (Fictício)",
  turma: "Turma Demonstrativa — Cenário Educativo",
  atividadesConcluidas: 3,
  totalAtividades: 6,
  pontuacao: 180
};

export const DADOS_DEMONSTRATIVOS = {
  nomeApp: "EnfTreino",
  avisoEducativo: AVISO_EDUCATIVO,
  telas: TELAS_ENFTREINO,
  resumoInicial:
    "Plataforma educativa demonstrativa com cenários fictícios para apoiar o estudo e o treinamento em enfermagem.",
  estudante: ESTUDANTE_DEMONSTRATIVO
};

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
  }
];

export const ITENS_FAVORITOS_INICIAIS = [
  {
    id: "fav-comunicacao-plantao",
    titulo: "Comunicação clara na passagem de plantão (cenário fictício)",
    categoria: "Comunicação na prática"
  },
  {
    id: "fav-checklist-plantao",
    titulo: "Lista de verificação de encerramento de plantão",
    categoria: "Lista de verificação"
  }
];