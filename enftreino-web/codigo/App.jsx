import React, { useEffect, useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "./dados/dadosConteudo";
import { observarUsuario } from "./servicos/authService.js";
import { salvarHistoricoEstudo } from "./servicos/historicoService.js";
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
      throw new Error("Faça login com o Google para guardar no histórico.");
    }
    await salvarHistoricoEstudo(usuario.uid, resumo);
  }

  function renderizarTela() {
    switch (telaAtual) {
      case "Abertura":
        return <Abertura aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Acesso":
        return <Acesso aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Comunicação na prática":
        return <Comunicacao aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Lista de verificação":
        return <ListaDeVerificacao aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Simulação":
        return <Simulacao aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Questionário":
        return <Questionario aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Meu progresso":
        return <Progresso aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Favoritos":
        return <Favoritos aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Perfil":
        return <Perfil aoNavegar={setTelaAtual} usuario={usuario} />;
      case "Sobre o projeto":
        return <SobreProjeto aoNavegar={setTelaAtual} usuario={usuario} />;
      case NOME_TELA_IA:
        return (
          <ChatIA
            aoNavegar={setTelaAtual}
            usuario={usuario}
            onSalvarResumoHistorico={handleSalvarResumoHistorico}
          />
        );
      case "Início":
      default:
        return <Inicio aoNavegar={setTelaAtual} usuario={usuario} />;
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
              onClick={() => setTelaAtual(nomeTela)}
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