import { DADOS_DEMONSTRATIVOS } from "../../dados/demoData";

export default function Inicio({ aoNavegar }) {
  const { estudante, dicaDoDia } = DADOS_DEMONSTRATIVOS;

  return (
    <section className="cartao">
      <h2>Olá, {estudante.nome}!</h2>
      <p>{estudante.perfil}</p>

      <div className="cartao" style={{ marginTop: "16px", backgroundColor: "#f0fdfa" }}>
        <h3>Dica do dia: {dicaDoDia.titulo}</h3>
        <p>{dicaDoDia.descricao}</p>
      </div>

      <p>
        Progresso demonstrativo: <strong>{estudante.atividadesConcluidas}/{estudante.totalAtividades}</strong> atividades ({estudante.pontuacao} pts)
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "16px" }}>
        <button type="button" className="botao-primario" onClick={() => aoNavegar("Comunicação na prática")}>
          Comunicação na prática
        </button>
        <button type="button" className="botao-atalho" onClick={() => aoNavegar("Lista de verificação")}>
          Lista de verificação
        </button>
        <button type="button" className="botao-atalho" onClick={() => aoNavegar("Simulação")}>
          Simulação
        </button>
        <button type="button" className="botao-atalho" onClick={() => aoNavegar("Questionário")}>
          Questionário
        </button>
      </div>
    </section>
  );
}