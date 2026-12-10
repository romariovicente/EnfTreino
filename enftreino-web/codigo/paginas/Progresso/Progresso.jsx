import React, { useEffect, useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "../../dados/dadosConteudo";
import { listarHistoricoEstudos, salvarRegistroEstudo } from "../../servicos/historicoService.js";

export default function Progresso({ aoNavegar, usuario }) {
  const { estudante } = DADOS_DEMONSTRATIVOS;
  const percentual =
    estudante.totalAtividades > 0
      ? Math.round((estudante.atividadesConcluidas / estudante.totalAtividades) * 100)
      : 0;

  const [registros, setRegistros] = useState([]);
  const [modulo, setModulo] = useState("Passagem de plantão");
  const [topico, setTopico] = useState("Cenário fictício SBAR");
  const [pontuacao, setPontuacao] = useState(85);
  const [observacao, setObservacao] = useState("Simulação educativa com dados fictícios.");
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso] = useState("");

  async function carregarHistorico(uid) {
    if (!uid) {
      setRegistros([]);
      return;
    }
    setCarregando(true);
    setAviso("");
    try {
      const lista = await listarHistoricoEstudos(uid);
      setRegistros(lista);
    } catch (erro) {
      setAviso(erro?.message || "Erro ao carregar histórico do Firestore.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarHistorico(usuario?.uid);
  }, [usuario?.uid]);

  async function handleSalvar(evento) {
    evento.preventDefault();
    if (!usuario?.uid) {
      setAviso("Entre com sua conta Google na aba Acesso ou Perfil para salvar no Firestore.");
      return;
    }
    setSalvando(true);
    setAviso("");
    try {
      await salvarRegistroEstudo(usuario.uid, {
        modulo,
        topico,
        pontuacao: Number(pontuacao) || 0,
        observacao
      });
      setTopico("");
      setObservacao("");
      setAviso("Registro fictício salvo no histórico do Firestore.");
      await carregarHistorico(usuario.uid);
    } catch (erro) {
      setAviso(erro?.message || "Não foi possível salvar o registro.");
    } finally {
      setSalvando(false);
    }
  }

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

      <div
        style={{
          marginTop: "20px",
          paddingTop: "16px",
          borderTop: "1px solid var(--borda-suave)"
        }}
      >
        <h3 style={{ color: "var(--cor-principal)", marginBottom: "8px" }}>
          Histórico de estudos (Firestore demonstrativo)
        </h3>

        {!usuario ? (
          <div
            style={{
              padding: "12px",
              borderRadius: "10px",
              backgroundColor: "#eff6ff",
              border: "1px solid var(--borda-suave)",
              marginBottom: "12px"
            }}
          >
            <p style={{ margin: "0 0 8px 0" }}>
              Faça login com Google para persistir e consultar seu histórico fictício de estudos na nuvem.
            </p>
            <button type="button" className="botao-primario" onClick={() => aoNavegar?.("Acesso")}>
              Ir para Acesso
            </button>
          </div>
        ) : (
          <form onSubmit={handleSalvar} style={{ display: "grid", gap: "10px", maxWidth: "460px", marginBottom: "16px" }}>
            <label style={{ display: "grid", gap: "4px" }}>
              <span>Módulo</span>
              <input
                type="text"
                value={modulo}
                onChange={(e) => setModulo(e.target.value)}
                style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid var(--borda-suave)" }}
              />
            </label>
            <label style={{ display: "grid", gap: "4px" }}>
              <span>Tópico fictício</span>
              <input
                type="text"
                value={topico}
                onChange={(e) => setTopico(e.target.value)}
                placeholder="Ex.: Cenário fictício SBAR"
                style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid var(--borda-suave)" }}
              />
            </label>
            <label style={{ display: "grid", gap: "4px" }}>
              <span>Pontuação demonstrativa</span>
              <input
                type="number"
                value={pontuacao}
                onChange={(e) => setPontuacao(e.target.value)}
                style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid var(--borda-suave)" }}
              />
            </label>
            <label style={{ display: "grid", gap: "4px" }}>
              <span>Observação educativa (fictícia)</span>
              <input
                type="text"
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
                placeholder="Ex.: Simulação educativa com dados fictícios."
                style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid var(--borda-suave)" }}
              />
            </label>
            <button
              type="submit"
              className="botao-primario"
              disabled={salvando}
              style={{ backgroundColor: "var(--cor-complementar)", borderColor: "var(--cor-complementar)" }}
            >
              {salvando ? "Salvando..." : "Salvar no histórico"}
            </button>
          </form>
        )}

        {aviso && <p style={{ color: "var(--cor-principal)", marginBottom: "10px" }}>{aviso}</p>}
        {carregando && <p>Carregando histórico...</p>}

        {usuario && !carregando && (
          <div style={{ display: "grid", gap: "8px" }}>
            {registros.length === 0 ? (
              <p>Nenhum registro fictício salvo ainda para esta conta.</p>
            ) : (
              registros.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    backgroundColor: "#ffffff",
                    border: "1px solid var(--borda-suave)"
                  }}
                >
                  <strong style={{ color: "var(--cor-principal)" }}>{item.modulo}</strong> — {item.topico}{" "}
                  <span style={{ color: "var(--cor-complementar)", fontWeight: 600 }}>
                    ({item.pontuacao} pts)
                  </span>
                  {item.observacao && <p style={{ margin: "4px 0 0 0", fontSize: "0.92rem" }}>{item.observacao}</p>}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}