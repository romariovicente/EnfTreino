import React, { useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "../../dados/dadosConteudo";
import { entrarComGoogle, sairDaConta } from "../../servicos/authService.js";

export default function Perfil({ aoNavegar, usuario }) {
  const { estudante, avisoEducativo } = DADOS_DEMONSTRATIVOS;
  const [statusAuth, setStatusAuth] = useState("");
  const [carregandoAuth, setCarregandoAuth] = useState(false);

  async function handleGoogleLogin() {
    if (carregandoAuth) return;
    setCarregandoAuth(true);
    setStatusAuth("");
    try {
      await entrarComGoogle();
      setStatusAuth("Conta Google conectada com sucesso.");
    } catch (erro) {
      setStatusAuth(erro?.message || "Falha ao autenticar com Google.");
    } finally {
      setCarregandoAuth(false);
    }
  }

  async function handleSair() {
    if (carregandoAuth) return;
    setCarregandoAuth(true);
    setStatusAuth("");
    try {
      await sairDaConta();
      setStatusAuth("Sessão Google encerrada.");
    } catch (erro) {
      setStatusAuth(erro?.message || "Não foi possível encerrar a sessão.");
    } finally {
      setCarregandoAuth(false);
    }
  }

  return (
    <section className="cartao">
      <h2>Perfil demonstrativo</h2>
      <p><strong>Perfil:</strong> {estudante.nome}</p>
      <p><strong>Contexto:</strong> {estudante.turma}</p>
      <p><strong>Pontuação fictícia:</strong> {estudante.pontuacao} pontos</p>

      <div
        style={{
          marginTop: "12px",
          marginBottom: "12px",
          padding: "12px",
          borderRadius: "12px",
          backgroundColor: "#f0fdfa",
          border: "1px solid var(--borda-suave)"
        }}
      >
        <p style={{ margin: 0 }}>
          <strong>Autenticação Google:</strong>{" "}
          {usuario
            ? `${usuario.displayName || "Estudante"} (${usuario.email || "sem e-mail visível"})`
            : "Não autenticado (modo demonstrativo local)"}
        </p>
        <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
          {!usuario ? (
            <button
              type="button"
              className="botao-primario"
              onClick={handleGoogleLogin}
              disabled={carregandoAuth}
              style={{ backgroundColor: "var(--cor-complementar)", borderColor: "var(--cor-complementar)" }}
            >
              {carregandoAuth ? "Conectando..." : "Entrar com Google"}
            </button>
          ) : (
            <button type="button" className="botao-secundario" onClick={handleSair} disabled={carregandoAuth}>
              {carregandoAuth ? "Saindo..." : "Sair da conta"}
            </button>
          )}
        </div>
        {statusAuth && <p style={{ marginTop: "8px", color: "var(--cor-principal)" }}>{statusAuth}</p>}
      </div>

      <p className="aviso-educativo">{avisoEducativo}</p>
      <button type="button" className="botao-secundario" onClick={() => aoNavegar?.("Início")}>
        Voltar ao início
      </button>
    </section>
  );
}