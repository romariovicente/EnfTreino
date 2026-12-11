import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { app } from "./firebaseConfig.js";

const ai = getAI(app, { backend: new GoogleAIBackend() });

const SYSTEM_INSTRUCTION = [
  "Você é um assistente educativo do projeto EnfTreino, voltado para estudantes de enfermagem em cenários fictícios de aprendizagem.",
  "Explique conceitos teóricos, boas práticas de comunicação em saúde (como SBAR, passagem de plantão e listas de verificação) e organização de estudos de forma clara, objetiva e em português do Brasil.",
  "Responda em texto limpo e organizado em parágrafos ou listas simples com hífen (-), sem usar formatação Markdown como asteriscos duplos (**), cerquilhas (###) ou blocos de código.",
  "Nunca faça diagnósticos clínicos reais, não prescreva tratamentos nem substitua aulas, protocolos institucionais ou supervisão docente.",
  "Mantenha sempre o tom pedagógico e relembre o caráter educativo quando relevante."
].join(" ");

const modeloEducativo = getGenerativeModel(ai, {
  model: "gemini-3.5-flash-lite",
  systemInstruction: SYSTEM_INSTRUCTION
});

export function limparMarcacaoMarkdown(texto) {
  return String(texto ?? "")
    .replace(/```[a-zA-Z0-9_-]*\n?/g, "")
    .replace(/```/g, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .trim();
}

export function traduzirErroIA(erro) {
  const mensagem = String(erro?.message || erro || "");
  if (mensagem.includes("429") || mensagem.toLowerCase().includes("overloaded")) {
    return "O serviço de IA está momentaneamente sobrecarregado. Aguarde alguns segundos e tente enviar novamente.";
  }
  if (mensagem.includes("401") || mensagem.includes("403")) {
    return "Não foi possível validar o acesso ao serviço de IA no momento. Recarregue a página e tente novamente.";
  }
  return mensagem || "Não foi possível obter uma resposta educativa no momento.";
}

async function gerarComTentativa(promptFinal) {
  try {
    return await modeloEducativo.generateContent(promptFinal);
  } catch (erro) {
    const mensagem = String(erro?.message || "");
    if (mensagem.includes("429") || mensagem.toLowerCase().includes("overloaded")) {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      return await modeloEducativo.generateContent(promptFinal);
    }
    throw erro;
  }
}

export async function perguntarEnfTreinoIA(pergunta, historicoMensagens = []) {
  const textoLimpo = (pergunta || "").trim();
  if (!textoLimpo) {
    throw new Error("Digite uma pergunta para consultar o EnfTreino I.A.");
  }

  const contextoAnterior = historicoMensagens
    .slice(-6)
    .map((item) => `${item.autor === "usuario" ? "Você" : "EnfTreino I.A"}: ${item.texto}`)
    .join("\n");

  const promptFinal = contextoAnterior
    ? `Contexto recente da conversa educativa:\n${contextoAnterior}\n\nNova pergunta do estudante:\n${textoLimpo}`
    : textoLimpo;

  try {
    const resultado = await gerarComTentativa(promptFinal);
    const respostaTexto = resultado?.response?.text?.();

    if (!respostaTexto || !respostaTexto.trim()) {
      throw new Error("Não foi possível obter uma resposta educativa no momento.");
    }

    return limparMarcacaoMarkdown(respostaTexto);
  } catch (erro) {
    throw new Error(traduzirErroIA(erro));
  }
}