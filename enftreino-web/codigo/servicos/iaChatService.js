import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { app } from "./firebaseConfig.js";

const ai = getAI(app, { backend: new GoogleAIBackend() });

const SYSTEM_INSTRUCTION = [
  "És um assistente educativo do projeto EnfTreino, voltado para estudantes de enfermagem em cenários fictícios de aprendizagem.",
  "Explica conceitos teóricos, boas práticas de comunicação em saúde (como SBAR, passagem de plantão e listas de verificação) e organização de estudos de forma clara, objetiva e em português.",
  "Nunca faças diagnósticos clínicos reais, não prescrevas tratamentos nem substitua aulas, protocolos institucionais ou supervisão docente.",
  "Mantém sempre o tom pedagógico e relembra o caráter educativo quando relevante."
].join(" ");

const modeloEducativo = getGenerativeModel(ai, {
  model: "gemini-3.5-flash-lite",
  systemInstruction: SYSTEM_INSTRUCTION
});

export async function perguntarEnfTreinoIA(pergunta, historicoMensagens = []) {
  const textoLimpo = (pergunta || "").trim();
  if (!textoLimpo) {
    throw new Error("Digite uma pergunta para consultar o EnfTreino I.A.");
  }

  const contextoAnterior = historicoMensagens
    .slice(-6)
    .map((item) => `${item.autor === "usuario" ? "Estudante" : "EnfTreino I.A"}: ${item.texto}`)
    .join("\n");

  const promptFinal = contextoAnterior
    ? `Contexto recente da conversa educativa:\n${contextoAnterior}\n\nNova pergunta do estudante:\n${textoLimpo}`
    : textoLimpo;

  const resultado = await modeloEducativo.generateContent(promptFinal);
  const respostaTexto = resultado?.response?.text?.();

  if (!respostaTexto || !respostaTexto.trim()) {
    throw new Error("Não foi possível obter uma resposta educativa no momento.");
  }

  return respostaTexto.trim();
}