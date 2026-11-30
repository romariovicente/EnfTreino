import { useState } from "react";

const ITENS_FAVORITOS = [
  { id: 1, titulo: "Comunicação clara na equipe", categoria: "Dicas" },
  { id: 2, titulo: "Passagem de plantão — Conferência inicial", categoria: "Checklists" },
  { id: 3, titulo: "Cenário fictício: Informação incompleta", categoria: "Simulações" }
];

const CATEGORIAS = ["Todos", "Dicas", "Checklists", "Simulações"];

export default function Favoritos() {
  const [filtro, setFiltro] = useState("Todos");

  const visiveis =
    filtro === "Todos"
      ? ITENS_FAVORITOS
      : ITENS_FAVORITOS.filter((item) => item.categoria === filtro);

  return (
    <section className="cartao">
      <h2>Favoritos</h2>
      <p>Itens demonstrativos salvos para consulta rápida.</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`botao-atalho ${filtro === cat ? "ativo" : ""}`}
            onClick={() => setFiltro(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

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
    </section>
  );
}