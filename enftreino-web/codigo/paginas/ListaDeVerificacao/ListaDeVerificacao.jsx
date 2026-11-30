import { useState } from "react";

const ITENS_INICIAIS = [
  "Identificação e localização do leito (cenário fictício)",
  "Alterações relevantes observadas no plantão",
  "Cuidados e orientações realizados",
  "Pendências para acompanhamento da equipe",
  "Esclarecimento de dúvidas antes de encerrar"
];

export default function ListaDeVerificacao() {
  const [marcados, setMarcados] = useState([]);

  function alternarItem(item) {
    setMarcados((atual) =>
      atual.includes(item) ? atual.filter((i) => i !== item) : [...atual, item]
    );
  }

  return (
    <section className="cartao">
      <h2>Lista de verificação — Passagem de plantão</h2>
      <p>Conferência educativa com dados demonstrativos: <strong>{marcados.length} de {ITENS_INICIAIS.length}</strong> itens marcados.</p>

      <ul style={{ listStyle: "none", marginTop: "14px", display: "grid", gap: "10px" }}>
        {ITENS_INICIAIS.map((item) => (
          <li key={item}>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={marcados.includes(item)}
                onChange={() => alternarItem(item)}
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}