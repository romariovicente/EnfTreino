import { useEffect, useState } from "react";
import {
  carregarChecklistMarcado,
  obterChecklistPlantao,
  salvarChecklistMarcado
} from "../../servicos/treinoServico";

export default function ListaDeVerificacao() {
  const itens = obterChecklistPlantao();
  const [marcados, setMarcados] = useState(() => carregarChecklistMarcado());

  useEffect(() => {
    salvarChecklistMarcado(marcados);
  }, [marcados]);

  function alternarItem(item) {
    setMarcados((atual) =>
      atual.includes(item) ? atual.filter((i) => i !== item) : [...atual, item]
    );
  }

  return (
    <section className="cartao">
      <h2>Lista de verificação — Passagem de plantão</h2>
      <p>
        Conferência educativa com dados demonstrativos: <strong>{marcados.length} de {itens.length}</strong> itens marcados.
      </p>

      <ul style={{ listStyle: "none", marginTop: "14px", display: "grid", gap: "10px" }}>
        {itens.map((item) => (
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

      {marcados.length > 0 && (
        <button
          type="button"
          className="botao-atalho"
          style={{ marginTop: "14px" }}
          onClick={() => setMarcados([])}
        >
          Limpar marcações
        </button>
      )}
    </section>
  );
}