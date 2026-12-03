import React, { useState } from "react";
import { DADOS_DEMONSTRATIVOS } from "./dados/dadosConteudo";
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
import NavegacaoInferior from "./componentes/NavegacaoInferior/NavegacaoInferior";

export default function App() {
  const [telaAtual, setTelaAtual] = useState("Início");
  const [abaInferior, setAbaInferior] = useState("Início");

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

  function renderizarTela() {
    switch (telaAtual) {
      case "Abertura":
        return <Abertura aoNavegar={setTelaAtual} />;
      case "Acesso":
        return <Acesso aoNavegar={setTelaAtual} />;
      case "Comunicação na prática":
        return <Comunicacao aoNavegar={setTelaAtual} />;
      case "Lista de verificação":
        return <ListaDeVerificacao aoNavegar={setTelaAtual} />;
      case "Simulação":
        return <Simulacao aoNavegar={setTelaAtual} />;
      case "Questionário":
        return <Questionario aoNavegar={setTelaAtual} />;
      case "Meu progresso":
        return <Progresso aoNavegar={setTelaAtual} />;
      case "Favoritos":
        return <Favoritos aoNavegar={setTelaAtual} />;
      case "Perfil":
        return <Perfil aoNavegar={setTelaAtual} />;
      case "Sobre o projeto":
        return <SobreProjeto aoNavegar={setTelaAtual} />;
      case "Início":
      default:
        return <Inicio aoNavegar={setTelaAtual} />;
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
          {DADOS_DEMONSTRATIVOS.telas.map((nomeTela) => (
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