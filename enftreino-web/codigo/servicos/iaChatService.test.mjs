import test from "node:test";
import assert from "node:assert/strict";

// Utilitarios espelhando as regras de limpeza e formatacao do iaChatService.js
function limparMarcacaoMarkdown(texto) {
  return String(texto ?? "")
    .replace(/```[^\r\n]*\r?\n([\s\S]*?)```/g, "$1")
    .replace(/```/g, "")
    .replace(/`([^`\r\n]*)`/g, "$1")
    .replace(/`/g, "")
    .replace(/^#{1,6}[ \t]*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .trim();
}

function traduzirErroIA(erro) {
  const mensagem = String(erro?.message || erro || "");
  if (mensagem.includes("429") || mensagem.toLowerCase().includes("overloaded")) {
    return "O serviço de IA está momentaneamente sobrecarregado. Aguarde alguns segundos e tente enviar novamente.";
  }
  if (mensagem.includes("401") || mensagem.includes("403")) {
    return "Não foi possível validar o acesso ao serviço de IA no momento. Recarregue a página e tente novamente.";
  }
  return mensagem || "Não foi possível obter uma resposta educativa no momento.";
}

function montarPromptEducativo(pergunta, historicoMensagens = []) {
  const textoLimpo = (pergunta || "").trim();
  if (!textoLimpo) {
    throw new Error("Digite uma pergunta para consultar o EnfTreino I.A.");
  }

  const contextoAnterior = historicoMensagens
    .slice(-6)
    .map((item) => `${item.autor === "usuario" ? "Você" : "EnfTreino I.A"}: ${item.texto}`)
    .join("\n");

  return contextoAnterior
    ? `Contexto recente da conversa educativa:\n${contextoAnterior}\n\nNova pergunta do estudante:\n${textoLimpo}`
    : textoLimpo;
}

test("limparMarcacaoMarkdown remove titulos, negrito e italico com asteriscos", () => {
  const entrada = "### Metodo SBAR\n**Situacao:** avaliacao inicial *ficticia*.";
  const saida = limparMarcacaoMarkdown(entrada);
  assert.equal(saida, "Metodo SBAR\nSituacao: avaliacao inicial ficticia.");
});

test("montarPromptEducativo rejeita pergunta vazia, sem historico retorna pergunta e limita a 6 mensagens", () => {
  assert.throws(
    () => montarPromptEducativo("   "),
    /Digite uma pergunta para consultar o EnfTreino I\.A\./
  );

  assert.equal(
    montarPromptEducativo("  O que significa SBAR?  ", []),
    "O que significa SBAR?"
  );

  const historico = Array.from({ length: 8 }, (_, i) => ({
    autor: i % 2 === 0 ? "usuario" : "ia",
    texto: `msg-${i}`
  }));

  const prompt = montarPromptEducativo("Como estruturar a avaliacao?", historico);
  assert.ok(!prompt.includes("msg-0"));
  assert.ok(!prompt.includes("msg-1"));
  assert.ok(prompt.includes("Você: msg-2"));
  assert.ok(prompt.includes("EnfTreino I.A: msg-7"));
  assert.ok(prompt.endsWith("Nova pergunta do estudante:\nComo estruturar a avaliacao?"));
});

test("traduzirErroIA mapeia codigos 429 e 401/403 e trata erro generico", () => {
  assert.match(traduzirErroIA(new Error("429 Too Many Requests")), /sobrecarregado/i);
  assert.match(traduzirErroIA(new Error("403 Forbidden")), /validar o acesso/i);
  assert.equal(traduzirErroIA(new Error("Falha de rede temporaria")), "Falha de rede temporaria");
  assert.match(traduzirErroIA(""), /Não foi possível obter uma resposta educativa/i);
});
test("limparMarcacaoMarkdown remove blocos de codigo e crases inline", () => {
  const crase = String.fromCharCode(96);
  const cerca = crase.repeat(3);
  const entrada = "### SBAR\n" + cerca + "text\nPasso 1\n" + cerca + "\nUse " + crase + "SBAR" + crase + " com **clareza**.";
  const limpo = limparMarcacaoMarkdown(entrada);
  assert.ok(!limpo.includes(cerca));
  assert.ok(!limpo.includes("###"));
  assert.ok(limpo.includes("Passo 1"));
  assert.ok(limpo.includes("Use SBAR com clareza."));
});