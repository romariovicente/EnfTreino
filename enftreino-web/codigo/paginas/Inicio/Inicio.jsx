import React from "react";
import { DADOS_DEMONSTRATIVOS } from "../../dados/dadosConteudo";

export default function Inicio({ aoNavegar }) {
  return (
    <section className="cartao">
      <h2>Início</h2>
      <p>{DADOS_DEMONSTRATIVOS.resumoInicial}</p>
      <p className="aviso-educativo">{DADOS_DEMONSTRATIVOS.avisoEducativo}</p>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
        <button type="button" className="botao-primario" onClick={() => aoNavegar?.("Comunicação na prática")}>
          Comunicação na prática
        </button>
        <button type="button" className="botao-secundario" onClick={() => aoNavegar?.("Simulação")}>
          Iniciar simulação
        </button>
        <button type="button" className="botao-secundario" onClick={() => aoNavegar?.("Meu progresso")}>
          Ver progresso
        </button>
      </div>
    </section>
  );
}