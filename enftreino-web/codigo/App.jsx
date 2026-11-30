import { useState } from "react";
import "./estilos/theme.css";
import { DADOS_DEMONSTRATIVOS } from "./dados/demoData";
import NavegacaoInferior from "./componentes/NavegacaoInferior/NavegacaoInferior";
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

export default function App() {
  const [telaAtual, setTelaAtual] = useState("Início");
  const [abaInferior, setAbaInferior] = useState("Início");

  function aoSelecionarAba(aba) {
    setAbaInferior(aba);
    if (aba === "Aprender") {
      setTelaAtual("Comunicação na prática");
    } else if (aba === "Praticar") {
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
        return <Abertura aoAvancar={() => setTelaAtual("Entrar e criar conta")} />;
      case "Entrar e criar conta":
        return <Acesso aoEntrar={() => setTelaAtual("Início")} />;
      case "Comunicação na prática":
        return <Comunicacao />;
      case "Lista de verificação":
        return <ListaDeVerificacao />;
      case "Simulação":
        return <Simulacao />;
      case "Questionário":
        return <Questionario />;
      case "Meu progresso":
        return <Progresso />;
      case "Favoritos":
        return <Favoritos />;
      case "Perfil":
        return <Perfil />;
      case "Início":
      default:
        return <Inicio aoNavegar={setTelaAtual} />;
    }
  }

  return (
    <div>
      <header className="cabecalho-app">
        <h1>EnfTreino</h1>
        <p className="aviso-educativo">{DADOS_DEMONSTRATIVOS.avisoEducativo}</p>
      </header>

      <main className="conteiner-principal">
        <div className="barra-atalhos-telas">
          {DADOS_DEMONSTRATIVOS.telas.map((nomeTela) => (
            <button
              key={nomeTela}
              type="button"
              className={`botao-atalho ${telaAtual === nomeTela ? "ativo" : ""}`}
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