import { useState } from "react";

const PERGUNTAS = [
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

export default function Questionario() {
  const [indice, setIndice] = useState(0);
  const [selecionada, setSelecionada] = useState(null);
  const [acertos, setAcertos] = useState(0);
  const [concluido, setConcluido] = useState(false);

  const atual = PERGUNTAS[indice];

  function avancar() {
    if (selecionada === null) return;
    const proximoAcertos = selecionada === atual.correta ? acertos + 1 : acertos;
    setAcertos(proximoAcertos);
    setSelecionada(null);

    if (indice + 1 < PERGUNTAS.length) {
      setIndice(indice + 1);
    } else {
      setConcluido(true);
    }
  }

  function reiniciar() {
    setIndice(0);
    setSelecionada(null);
    setAcertos(0);
    setConcluido(false);
  }

  return (
    <section className="cartao">
      <h2>Questionário de revisão</h2>
      {!concluido ? (
        <>
          <p>
            Pergunta {indice + 1} de {PERGUNTAS.length}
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
            disabled={selecionada === null}
            onClick={avancar}
          >
            {indice + 1 < PERGUNTAS.length ? "Próxima pergunta" : "Concluir questionário"}
          </button>
        </>
      ) : (
        <div style={{ marginTop: "10px" }}>
          <p>
            Resultado demonstrativo: você acertou <strong>{acertos}</strong> de <strong>{PERGUNTAS.length}</strong> perguntas.
          </p>
          <button type="button" className="botao-primario" style={{ marginTop: "12px" }} onClick={reiniciar}>
            Refazer questionário
          </button>
        </div>
      )}
    </section>
  );
}