import React, { useState } from "react";
import { perguntarEnfTreinoIA } from "../../servicos/iaChatService.js";

const SUGESTOES_RAPIDAS = [
  "Como estruturar uma passagem de plantão clara usando o método SBAR em cenário fictício?",
  "Quais cuidados de comunicação reduzem falhas ao receber informações incompletas?",
  "Como organizar uma lista de verificação educativa para conferência de rotinas?"
];

export default function ChatIA({ usuario, onSalvarResumoHistorico }) {
  const [pergunta, setPergunta] = useState("");
  const [mensagens, setMensagens] = useState([
    {
      id: "boas-vindas",
      autor: "ia",
      texto:
        "Olá! Sou o EnfTreino I.A. Podes pesquisar conceitos teóricos, estrutura de passagem de plantão (SBAR) e boas práticas de comunicação em cenários educativos fictícios."
    }
  ]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [avisoHistorico, setAvisoHistorico] = useState("");

  async function enviarPergunta(textoDireto) {
    const conteudo = (typeof textoDireto === "string" ? textoDireto : pergunta).trim();
    if (!conteudo || carregando) return;

    setErro("");
    setAvisoHistorico("");
    const msgUsuario = {
      id: `u-${Date.now()}`,
      autor: "usuario",
      texto: conteudo
    };

    const historicoAtual = [...mensagens, msgUsuario];
    setMensagens(historicoAtual);
    if (typeof textoDireto !== "string") {
      setPergunta("");
    }
    setCarregando(true);

    try {
      const resposta = await perguntarEnfTreinoIA(conteudo, historicoAtual);
      setMensagens((prev) => [
        ...prev,
        {
          id: `ia-${Date.now()}`,
          autor: "ia",
          texto: resposta,
          perguntaOrigem: conteudo
        }
      ]);
    } catch (err) {
      setErro(err?.message || "Erro ao consultar o EnfTreino I.A.");
    } finally {
      setCarregando(false);
    }
  }

  async function guardarNoProgresso(itemIa) {
    if (!onSalvarResumoHistorico) return;
    setAvisoHistorico("");
    try {
      await onSalvarResumoHistorico({
        modulo: "EnfTreino I.A Chat",
        topico: itemIa.perguntaOrigem || "Pesquisa educativa com IA",
        pontuacao: 50,
        observacao: itemIa.texto.slice(0, 180)
      });
      setAvisoHistorico("Resumo educativo guardado em Meu progresso.");
    } catch {
      setAvisoHistorico("Não foi possível guardar o resumo agora.");
    }
  }

  return (
    <section className="card-painel" aria-label="EnfTreino I.A Chat">
      <h2>EnfTreino I.A Chat</h2>
      <p>
        Pesquisa assistida por IA para apoio aos estudos em cenários educativos fictícios. Não substitui
        aulas, supervisão docente nem protocolos institucionais.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
        {SUGESTOES_RAPIDAS.map((sugestao) => (
          <button
            key={sugestao}
            type="button"
            className="btn-secundario"
            disabled={carregando}
            onClick={() => enviarPergunta(sugestao)}
          >
            {sugestao}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxHeight: "380px",
          overflowY: "auto",
          padding: "12px",
          borderRadius: "8px",
          backgroundColor: "#f4faf9",
          border: "1px solid #cfe6e2",
          marginBottom: "14px"
        }}
      >
        {mensagens.map((msg) => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.autor === "usuario" ? "flex-end" : "flex-start",
              maxWidth: "85%",
              padding: "10px 14px",
              borderRadius: "10px",
              backgroundColor: msg.autor === "usuario" ? "#0f4c5c" : "#ffffff",
              color: msg.autor === "usuario" ? "#ffffff" : "#12263a",
              border: msg.autor === "ia" ? "1px solid #b8dcd6" : "none",
              whiteSpace: "pre-line"
            }}
          >
            <strong>{msg.autor === "usuario" ? "Você" : "EnfTreino I.A"}:</strong>
            <div>{msg.texto}</div>
            {msg.autor === "ia" && msg.perguntaOrigem && usuario && onSalvarResumoHistorico && (
              <div style={{ marginTop: "8px" }}>
                <button
                  type="button"
                  className="btn-secundario"
                  onClick={() => guardarNoProgresso(msg)}
                >
                  Guardar resumo em Meu progresso
                </button>
              </div>
            )}
          </div>
        ))}

        {carregando && (
          <div style={{ color: "#0f766e", fontWeight: 500 }}>
            A consultar o EnfTreino I.A...
          </div>
        )}
      </div>

      {erro && (
        <p role="alert" style={{ color: "#b91c1c", marginBottom: "10px" }}>
          {erro}
        </p>
      )}
      {avisoHistorico && (
        <p style={{ color: "#0f766e", marginBottom: "10px" }}>
          {avisoHistorico}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviarPergunta();
        }}
        style={{ display: "flex", gap: "8px" }}
      >
        <input
          type="text"
          value={pergunta}
          onChange={(e) => setPergunta(e.target.value)}
          placeholder="Escreve a tua dúvida educativa sobre enfermagem ou comunicação..."
          disabled={carregando}
          style={{ flex: 1, padding: "10px 12px", borderRadius: "6px", border: "1px solid #94a3b8" }}
        />
        <button type="submit" className="btn-primario" disabled={carregando || !pergunta.trim()}>
          Enviar
        </button>
      </form>
    </section>
  );
}