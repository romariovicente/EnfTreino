import { useState } from "react";
import { obterOpcoesSimulacao } from "../../servicos/treinoServico";
import { salvarRegistroEstudo } from "../../servicos/historicoService.js";

export default function Simulacao({ usuario }) {
  const opcoes = obterOpcoesSimulacao();
  const [escolha, setEscolha] = useState("");
  const [confirmada, setConfirmada] = useState(false);
  const [chaveRegistrada, setChaveRegistrada] = useState("");
  const [statusHistorico, setStatusHistorico] = useState("");

  const opcaoSelecionada = opcoes.find((o) => o.id === escolha);

  async function confirmarEscolha() {
    if (!opcaoSelecionada) return;
    setConfirmada(true);

    const chaveAtual = `${opcaoSelecionada.id}-${opcaoSelecionada.correta ? "ok" : "rev"}`;
    if (chaveRegistrada === chaveAtual) {
      return;
    }

    if (!usuario?.uid) {
      setStatusHistorico("Entre com sua conta Google para salvar esta simulação no histórico.");
      return;
    }

    setStatusHistorico("Registrando simulação fictícia no histórico...");
    try {
      await salvarRegistroEstudo(usuario.uid, {
        modulo: "Simulação prática",
        topico: `Informação incompleta (Opção ${opcaoSelecionada.id})`,
        pontuacao: opcaoSelecionada.correta ? 100 : 50,
        observacao: opcaoSelecionada.correta
          ? "Conduta segura demonstrativa: confirmação clara na passagem de plantão fictícia."
          : "Revisão educativa: priorizar confirmação explícita diante de informação incompleta."
      });
      setChaveRegistrada(chaveAtual);
      setStatusHistorico("Simulação fictícia salva automaticamente em Meu progresso.");
    } catch (erro) {
      setStatusHistorico(erro?.message || "Não foi possível salvar a simulação no histórico.");
    }
  }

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
                setStatusHistorico("");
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
        onClick={confirmarEscolha}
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
          {statusHistorico && (
            <p style={{ marginTop: "8px", color: "var(--cor-principal)", fontWeight: 600 }}>
              {statusHistorico}
            </p>
          )}
        </div>
      )}
    </section>
  );
}