import { useState } from "react";
import { entrarComGoogle } from "../../servicos/authService.js";

export default function Acesso({ aoNavegar, aoEntrar, usuario }) {
  const [modo, setModo] = useState("entrar");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erroForm, setErroForm] = useState("");
  const [carregandoGoogle, setCarregandoGoogle] = useState(false);

  async function handleEntrarComGoogle() {
    if (carregandoGoogle) return;
    setCarregandoGoogle(true);
    setMensagem("");
    setErroForm("");
    try {
      const user = await entrarComGoogle();
      setMensagem(`Sessão Google iniciada para ${user.displayName || user.email || "estudante"}.`);
      if (aoNavegar) {
        aoNavegar("Meu progresso");
      } else if (aoEntrar) {
        aoEntrar();
      }
    } catch (erro) {
      setErroForm(erro?.message || "Não foi possível concluir o login com Google.");
    } finally {
      setCarregandoGoogle(false);
    }
  }

  function enviarFormulario(evento) {
    evento.preventDefault();
    setMensagem("");
    setErroForm("");

    const emailLimpo = String(email || "").trim().toLowerCase();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo);
    if (!emailValido) {
      setErroForm("Informe um e-mail educativo ilustrativo válido para continuar no modo demonstrativo.");
      return;
    }

    setEmail(emailLimpo);
    setMensagem(
      modo === "entrar"
        ? "Sessão demonstrativa iniciada com dados fictícios."
        : "Cadastro demonstrativo registrado localmente para fins educativos."
    );
    if (aoNavegar) {
      aoNavegar("Início");
    } else if (aoEntrar) {
      aoEntrar();
    }
  }

  return (
    <section className="cartao">
      <h2>{modo === "entrar" ? "Entrar na conta" : "Criar conta"}</h2>
      <p className="aviso-educativo">
        Este aplicativo possui finalidade exclusivamente educativa. Os exemplos utilizam personagens e dados fictícios. Não insira informações reais de pacientes, prontuários ou dados de saúde identificáveis.
      </p>

      {usuario && (
        <p style={{ marginTop: "8px", color: "var(--cor-complementar)", fontWeight: 600 }}>
          Conta Google ativa: {usuario.displayName || usuario.email}
        </p>
      )}

      <div style={{ display: "flex", gap: "8px", marginTop: "12px", marginBottom: "14px", flexWrap: "wrap" }}>
        <button
          type="button"
          className={["botao-atalho", modo === "entrar" ? "ativo" : ""].filter(Boolean).join(" ")}
          onClick={() => {
            setModo("entrar");
            setErroForm("");
          }}
        >
          Entrar
        </button>
        <button
          type="button"
          className={["botao-secundario", modo === "criar" ? "ativo" : ""].filter(Boolean).join(" ")}
          onClick={() => {
            setModo("criar");
            setErroForm("");
          }}
        >
          Criar conta
        </button>
        <button
          type="button"
          className="botao-primario"
          onClick={handleEntrarComGoogle}
          disabled={carregandoGoogle}
          style={{ backgroundColor: "var(--cor-complementar)", borderColor: "var(--cor-complementar)" }}
        >
          {carregandoGoogle ? "Conectando ao Google..." : "Entrar com Google"}
        </button>
      </div>

      <form onSubmit={enviarFormulario} style={{ display: "grid", gap: "10px", maxWidth: "420px" }}>
        <label style={{ display: "grid", gap: "4px" }}>
          <span>E-mail educativo (ilustrativo)</span>
          <input
            type="email"
            placeholder="estudante@exemplo.edu.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid var(--borda-suave)" }}
          />
        </label>

        <button type="submit" className="botao-primario">
          {modo === "entrar" ? "Entrar" : "Registrar"}
        </button>
      </form>

      {erroForm && <p role="alert" style={{ marginTop: "12px", color: "#b91c1c" }}>{erroForm}</p>}
      {mensagem && <p style={{ marginTop: "12px", color: "var(--cor-principal)" }}>{mensagem}</p>}
    </section>
  );
}