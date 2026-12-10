import { useState } from "react";
import { obterFavoritos } from "../../servicos/treinoServico";

const CATEGORIAS = [
  "Todos",
  "Comunicação na prática",
  "Lista de verificação",
  "Questionário"
];

export default function Favoritos() {
  const itens = obterFavoritos();
  const [filtro, setFiltro] = useState("Todos");

  const visiveis =
    filtro === "Todos"
      ? itens
      : itens.filter((item) => item.categoria === filtro);

  return (
    <section className="cartao">
      <h2>Favoritos</h2>
      <p>Itens demonstrativos salvos para consulta rápida.</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={["botao-atalho", filtro === cat ? "ativo" : ""].filter(Boolean).join(" ")}
            onClick={() => setFiltro(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {visiveis.length === 0 ? (
        <p style={{ marginTop: "14px", color: "var(--texto-secundario)" }}>
          Nenhum item demonstrativo encontrado para a categoria selecionada.
        </p>
      ) : (
        <ul style={{ listStyle: "none", marginTop: "14px", display: "grid", gap: "10px" }}>
          {visiveis.map((item) => (
            <li
              key={item.id}
              style={{
                border: "1px solid var(--borda-suave)",
                borderRadius: "12px",
                padding: "12px 14px"
              }}
            >
              <strong>{item.titulo}</strong> — <span style={{ color: "var(--texto-secundario)" }}>{item.categoria}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}