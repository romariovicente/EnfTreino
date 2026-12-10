import React, { useEffect, useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "./dados/dadosConteudo";
import { observarUsuario } from "./servicos/authService.js";
import { salvarRegistroEstudo } from "./servicos/historicoService.js";
import Abertura from "./paginas/Abertura/Abertura";
import Acesso from "./paginas/Acesso/Acesso";
import Inicio from "./paginas/Inicio/Inicio";
import Comunicacao from "./paginas/Comunicacao/Comunicacao";
import ListaDeVerificacao from "./paginas/ListaDeVerificacao/ListaDeVerificacao";
import Simulacao from "./paginas/Simulacao/Simulacao";
import Questionario from "./paginas/Questionario/Questionario";
import Progresso from "./paginas/Progresso/Progresso";
import Favoritos from "./paginas/Favoritos/Favoritos";
import Perfil from "./paginas/Perfil/Perfil";
import SobreProjeto from "./paginas/SobreProjeto/SobreProjeto";
import ChatIA from "./paginas/ChatIA/ChatIA.jsx";
import NavegacaoInferior from "./componentes/NavegacaoInferior/NavegacaoInferior";

const NOME_TELA_IA = "EnfTreino I.A";
const ABAS_PRINCIPAIS = new Set(["Início", "Praticar", "Progresso", NOME_TELA_IA]);

function mapearTelaParaAba(nomeTela) {
  if (nomeTela === "Simulação") return "Praticar";
  if (nomeTela === "Meu progresso") return "Progresso";
  if (ABAS_PRINCIPAIS.has(nomeTela)) return nomeTela;
  return null;
}

export default function App() {
  const [telaAtual, setTelaAtual] = useState("Início");
  const [abaInferior, setAbaInferior] = useState("Início");
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const cancelarEscuta = observarUsuario((user) => {
      setUsuario(user);
    });
    return () => cancelarEscuta();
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
    if (aba === "Praticar") {
      setTelaAtual("Simulação");
    } else if (aba === "Progresso") {
      setTelaAtual("Meu progresso");
    } else {
      setTelaAtual(aba);
    }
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

        {renderizarTela()}
      </main>

      <NavegacaoInferior abaAtiva={abaInferior} aoSelecionar={aoSelecionarAba} />
    </div>
  );
}