import { useState } from "react";
import { obterOpcoesSimulacao } from "../../servicos/treinoServico";

export default function Simulacao() {
  const opcoes = obterOpcoesSimulacao();
  const [escolha, setEscolha] = useState("");
  const [confirmada, setConfirmada] = useState(false);

  const opcaoSelecionada = opcoes.find((o) => o.id === escolha);

  return (
    <section className="cartao">
      <h2>Simulação — Informação incompleta</h2>
      <p>
        Durante uma passagem de plantão fictícia, um colega transmite um resumo rápido sem detalhar uma alteração observada. Como você agiria?
      </p>

      <div style={{ display: "grid", gap: "10px", marginTop: "14px" }}>
        {opcoes.map((opcao) => (
          <label
            key={opcao.id}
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
              name="opcaoSimulacao"
              value={opcao.id}
              checked={escolha === opcao.id}
              onChange={(e) => {
                setEscolha(e.target.value);
                setConfirmada(false);
              }}
            />
            <span><strong>{opcao.id}.</strong> {opcao.texto}</span>
          </label>
        ))}
      </div>

      <button
        type="button"
        className="botao-primario"
        style={{ marginTop: "14px" }}
        disabled={!escolha}
        onClick={() => setConfirmada(true)}
      >
        Confirmar resposta
      </button>

      {confirmada && opcaoSelecionada && (
        <div className="cartao" style={{ marginTop: "14px", backgroundColor: "#f0fdfa" }}>
          <p>
            {opcaoSelecionada.correta
              ? "Boa prática educativa: confirmar pontos essenciais e pedir esclarecimentos claros reduz falhas de comunicação."
              : "Reveja a conduta: em situações de dúvida ou informação incompleta, confirmar com clareza é mais seguro do que supor."}
          </p>
        </div>
      )}
    </section>
  );
}