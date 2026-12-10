import React, { Suspense, lazy, useEffect, useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "./dados/dadosConteudo";
import { observarUsuario } from "./servicos/authService.js";
import { salvarRegistroEstudo } from "./servicos/historicoService.js";
import NavegacaoInferior from "./componentes/NavegacaoInferior/NavegacaoInferior";

const Abertura = lazy(() => import("./paginas/Abertura/Abertura"));
const Acesso = lazy(() => import("./paginas/Acesso/Acesso"));
const Inicio = lazy(() => import("./paginas/Inicio/Inicio"));
const Comunicacao = lazy(() => import("./paginas/Comunicacao/Comunicacao"));
const ListaDeVerificacao = lazy(() => import("./paginas/ListaDeVerificacao/ListaDeVerificacao"));
const Simulacao = lazy(() => import("./paginas/Simulacao/Simulacao"));
const Questionario = lazy(() => import("./paginas/Questionario/Questionario"));
const Progresso = lazy(() => import("./paginas/Progresso/Progresso"));
const Favoritos = lazy(() => import("./paginas/Favoritos/Favoritos"));
const Perfil = lazy(() => import("./paginas/Perfil/Perfil"));
const SobreProjeto = lazy(() => import("./paginas/SobreProjeto/SobreProjeto"));
const ChatIA = lazy(() => import("./paginas/ChatIA/ChatIA.jsx"));

const NOME_TELA_IA = "EnfTreino I.A";
const ABAS_PRINCIPAIS = new Set(["Início", "Praticar", "Progresso", NOME_TELA_IA]);

export function mapearTelaParaAba(nomeTela) {
  if (nomeTela === "Simulação") return "Praticar";
  if (nomeTela === "Meu progresso") return "Progresso";
  if (ABAS_PRINCIPAIS.has(nomeTela)) return nomeTela;
  return null;
}

export function resolverTelaPorAba(aba) {
  if (aba === "Praticar") return "Simulação";
  if (aba === "Progresso") return "Meu progresso";
  return aba || "Início";
}

export default function App() {
  const [telaAtual, setTelaAtual] = useState("Início");
  const [abaInferior, setAbaInferior] = useState("Início");
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const cancelarEscuta = observarUsuario((user) => {
      setUsuario(user);
    });
    if (typeof cancelarEscuta === "function") {
      return () => cancelarEscuta();
    }
    return undefined;
  }, []);

  const telasDisponiveis = Array.isArray(DADOS_DEMONSTRATIVOS.telas)
    ? (DADOS_DEMONSTRATIVOS.telas.includes(NOME_TELA_IA)
        ? DADOS_DEMONSTRATIVOS.telas
        : [...DADOS_DEMONSTRATIVOS.telas, NOME_TELA_IA])
    : [NOME_TELA_IA];

  function aoNavegarParaTela(nomeTela) {
    setTelaAtual(nomeTela);
    const abaCorrespondente = mapearTelaParaAba(nomeTela);
    if (abaCorrespondente) {
      setAbaInferior(abaCorrespondente);
    }
  }

  function aoSelecionarAba(aba) {
    setAbaInferior(aba);
    setTelaAtual(resolverTelaPorAba(aba));
  }

  async function handleSalvarResumoHistorico(resumo) {
    if (!usuario?.uid) {
      throw new Error("Faça login com o Google para salvar no histórico.");
    }
    await salvarRegistroEstudo(usuario.uid, resumo);
  }

  function renderizarTela() {
    switch (telaAtual) {
      case "Abertura":
        return <Abertura aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Acesso":
        return <Acesso aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Comunicação na prática":
        return <Comunicacao aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Lista de verificação":
        return <ListaDeVerificacao aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Simulação":
        return <Simulacao aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Questionário":
        return <Questionario aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Meu progresso":
        return <Progresso aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Favoritos":
        return <Favoritos aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Perfil":
        return <Perfil aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case "Sobre o projeto":
        return <SobreProjeto aoNavegar={aoNavegarParaTela} usuario={usuario} />;
      case NOME_TELA_IA:
        return (
          <ChatIA
            aoNavegar={aoNavegarParaTela}
            usuario={usuario}
            onSalvarResumoHistorico={handleSalvarResumoHistorico}
          />
        );
      case "Início":
      default:
        return <Inicio aoNavegar={aoNavegarParaTela} usuario={usuario} />;
    }
  }

  return (
    <div>
      <header className="cabecalho-app">
        <h1>{DADOS_DEMONSTRATIVOS.nomeApp}</h1>
        <p className="aviso-educativo">{DADOS_DEMONSTRATIVOS.avisoEducativo}</p>
      </header>

      <main className="container-principal">
        <div className="barra-atalhos-telas">
          {telasDisponiveis.map((nomeTela) => (
            <button
              key={nomeTela}
              type="button"
              className={["botao-atalho", telaAtual === nomeTela ? "ativo" : ""].filter(Boolean).join(" ")}
              onClick={() => aoNavegarParaTela(nomeTela)}
            >
              {nomeTela}
            </button>
          ))}
        </div>

        <Suspense fallback={<section className="cartao"><p>Carregando módulo educativo...</p></section>}>
          {renderizarTela()}
        </Suspense>
      </main>

      <NavegacaoInferior abaAtiva={abaInferior} aoSelecionar={aoSelecionarAba} />
    </div>
  );
}