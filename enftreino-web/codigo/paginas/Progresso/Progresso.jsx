import React from "react";
import { DADOS_DEMONSTRATIVOS } from "../../dados/dadosConteudo";

export default function Progresso() {
  const { estudante } = DADOS_DEMONSTRATIVOS;
  const percentual =
    estudante.totalAtividades > 0
      ? Math.round((estudante.atividadesConcluidas / estudante.totalAtividades) * 100)
      : 0;

  return (
    <section className="cartao">
      <h2>Meu progresso</h2>
      <p>Aproveitamento demonstrativo: <strong>{percentual}%</strong> ({estudante.pontuacao} pontos)</p>
      <div
        style={{
          marginTop: "12px",
          height: "12px",
          backgroundColor: "var(--borda-suave)",
          borderRadius: "999px",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: `${percentual}%`,
            height: "100%",
            backgroundColor: "var(--cor-complementar)"
          }}
        />
      </div>
      <ul style={{ marginLeft: "20px", marginTop: "16px" }}>
        <li>Conteúdos e atividades concluídas: {estudante.atividadesConcluidas} de {estudante.totalAtividades}</li>
        <li>Sugestão de revisão: Comunicação clara na passagem de plantão</li>
      </ul>
    </section>
  );
}