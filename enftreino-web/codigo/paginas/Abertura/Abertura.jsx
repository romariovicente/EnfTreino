export default function Abertura({ aoNavegar, aoAvancar }) {
  function irParaAcesso() {
    if (aoNavegar) {
      aoNavegar("Acesso");
    } else if (aoAvancar) {
      aoAvancar();
    }
  }

  return (
    <section className="cartao">
      <h2>EnfTreino — Aprendizagem e Treinamento em Enfermagem</h2>
      <p>
        Ambiente educativo para apoiar o estudo de comunicação segura, listas de verificação, simulações fictícias e revisão de conteúdos.
      </p>
      <p className="aviso-educativo" style={{ color: "var(--texto-secundario)", marginTop: "10px" }}>
        Este aplicativo possui finalidade exclusivamente educativa. Os exemplos utilizam personagens e dados fictícios. Não substitui aulas, supervisão docente, protocolos institucionais ou avaliação clínica.
      </p>
      <button type="button" className="botao-primario" style={{ marginTop: "16px" }} onClick={irParaAcesso}>
        Continuar para acesso
      </button>
    </section>
  );
}