import React from "react";
import { DADOS_DEMONSTRATIVOS } from "../../dados/dadosConteudo";

export default function Perfil({ aoNavegar }) {
  const { estudante, avisoEducativo } = DADOS_DEMONSTRATIVOS;

  return (
    <section className="cartao">
      <h2>Perfil demonstrativo</h2>
      <p><strong>Perfil:</strong> {estudante.nome}</p>
      <p><strong>Contexto:</strong> {estudante.turma}</p>
      <p><strong>Pontuação fictícia:</strong> {estudante.pontuacao} pontos</p>
      <p className="aviso-educativo">{avisoEducativo}</p>
      <button type="button" className="botao-secundario" onClick={() => aoNavegar?.("Início")}>
        Voltar ao início
      </button>
    </section>
  );
}