import { useState } from "react";
import { obterPerguntasQuestionario } from "../../servicos/treinoServico";
import { salvarRegistroEstudo } from "../../servicos/historicoService.js";

export default function Questionario({ usuario }) {
  const perguntas = obterPerguntasQuestionario();
  const [indice, setIndice] = useState(0);
  const [selecionada, setSelecionada] = useState(null);
  const [acertos, setAcertos] = useState(0);
  const [concluido, setConcluido] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [registrado, setRegistrado] = useState(false);
  const [statusHistorico, setStatusHistorico] = useState("");

  const atual = perguntas[indice];

  async function registrarConclusao(totalAcertos, totalPerguntas) {
    if (salvando || registrado) return;

    if (!usuario?.uid) {
      setStatusHistorico("Entre com sua conta Google para salvar este resultado no histórico.");
      return;
    }

    const pontuacaoCalculada =
      totalPerguntas > 0 ? Math.round((totalAcertos / totalPerguntas) * 100) : 0;

    setSalvando(true);
    setStatusHistorico("Salvando resultado fictício no histórico...");
    try {
      await salvarRegistroEstudo(usuario.uid, {
        modulo: "Questionário de revisão",
        topico: `Revisão educativa (${totalAcertos}/${totalPerguntas} acertos)`,
        pontuacao: pontuacaoCalculada,
        observacao: "Conclusão automática de questionário demonstrativo com dados fictícios."
      });
      setRegistrado(true);
      setStatusHistorico("Resultado fictício salvo automaticamente em Meu progresso.");
    } catch (erro) {
      setStatusHistorico(erro?.message || "Não foi possível salvar o resultado no histórico.");
    } finally {
      setSalvando(false);
    }
  }

  async function avancar() {
    if (selecionada === null || salvando) return;
    const proximoAcertos = selecionada === atual.correta ? acertos + 1 : acertos;
    setAcertos(proximoAcertos);
    setSelecionada(null);

    if (indice + 1 < perguntas.length) {
      setIndice(indice + 1);
    } else {
      setConcluido(true);
      await registrarConclusao(proximoAcertos, perguntas.length);
    }
  }

  function reiniciar() {
    setIndice(0);
    setSelecionada(null);
    setAcertos(0);
    setConcluido(false);
    setSalvando(false);
    setRegistrado(false);
    setStatusHistorico("");
  }

  return (
    <section className="cartao">
      <h2>Questionário de revisão</h2>
      {!concluido ? (
        <>
          <p>
            Pergunta {indice + 1} de {perguntas.length}
          </p>
          <h3 style={{ marginTop: "10px" }}>{atual.enunciado}</h3>

          <div style={{ display: "grid", gap: "8px", marginTop: "12px" }}>
            {atual.opcoes.map((texto, idx) => (
              <label
                key={texto}
                style={{
                  border: "1px solid var(--borda-suave)",
                  borderRadius: "12px",
                  padding: "10px 14px",
                  display: "flex",
                  gap: "10px",
                  cursor: "pointer"
                }}
              >
                <input
                  type="radio"
                  name="perguntaQuiz"
                  checked={selecionada === idx}
                  onChange={() => setSelecionada(idx)}
                />
                <span>{texto}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            className="botao-primario"
            style={{ marginTop: "14px" }}
            disabled={selecionada === null || salvando}
            onClick={avancar}
          >
            {salvando
              ? "Concluindo..."
              : indice + 1 < perguntas.length
                ? "Próxima pergunta"
                : "Concluir questionário"}
          </button>
        </>
      ) : (
        <div style={{ marginTop: "10px" }}>
          <p>
            Resultado demonstrativo: você acertou <strong>{acertos}</strong> de <strong>{perguntas.length}</strong> perguntas.
          </p>
          {statusHistorico && (
            <p style={{ marginTop: "8px", color: "var(--cor-principal)", fontWeight: 600 }}>
              {statusHistorico}
            </p>
          )}
          <button
            type="button"
            className="botao-primario"
            style={{ marginTop: "12px" }}
            disabled={salvando}
            onClick={reiniciar}
          >
            Refazer questionário
          </button>
        </div>
      )}
    </section>
  );
}