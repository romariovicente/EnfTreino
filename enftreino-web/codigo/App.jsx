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
    } else {
      setTelaAtual(aba === "Progresso" ? "Meu progresso" : aba);
    }
  }

  function renderizarTela() {
    switch (telaAtual) {
      case "Abertura":
        return <Abertura />;
      case "Entrar e criar conta":
        return <Acesso />;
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
        return <Inicio />;
    }
  }

  return (
    <main>
      <header>
        <h1>EnfTreino</h1>
        <p>{DADOS_DEMONSTRATIVOS.avisoEducativo}</p>
      </header>

      <div>
        {DADOS_DEMONSTRATIVOS.telas.map((nomeTela) => (
          <button
            key={nomeTela}
            type="button"
            onClick={() => setTelaAtual(nomeTela)}
          >
            {nomeTela}
          </button>
        ))}
      </div>

      {renderizarTela()}

      <NavegacaoInferior abaAtiva={abaInferior} aoSelecionar={aoSelecionarAba} />
    </main>
  );
}
