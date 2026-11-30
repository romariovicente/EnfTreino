import { useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "../../dados/demoData";

export default function Perfil() {
  const { estudante, avisoEducativo } = DADOS_DEMONSTRATIVOS;
  const [notificacoesAtivas, setNotificacoesAtivas] = useState(true);

  return (
    <section className="cartao">
      <h2>Meu perfil</h2>
      <p><strong>Nome:</strong> {estudante.nome}</p>
      <p><strong>Perfil educativo:</strong> {estudante.perfil}</p>

      <div style={{ marginTop: "14px" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={notificacoesAtivas}
            onChange={(e) => setNotificacoesAtivas(e.target.checked)}
          />
          <span>Lembretes educativos de estudo (demonstração)</span>
        </label>
      </div>

      <p className="aviso-educativo" style={{ color: "var(--texto-secundario)", marginTop: "16px" }}>
        {avisoEducativo}
      </p>
    </section>
  );
}