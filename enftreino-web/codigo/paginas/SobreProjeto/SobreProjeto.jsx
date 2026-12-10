export default function SobreProjeto({ aoNavegar }) {
  return (
    <section className="cartao">
      <h2>Sobre o projeto</h2>
      <p>
        O EnfTreino é um protótipo educativo demonstrativo desenvolvido para apoiar o estudo de comunicação em equipe, listas de verificação, simulações fictícias e revisão de conteúdos.
      </p>
      <p className="aviso-educativo" style={{ color: "var(--texto-secundario)", marginTop: "10px" }}>
        Este aplicativo possui finalidade exclusivamente educativa. Os exemplos utilizam personagens e dados fictícios. Não substitui aulas, supervisão docente, protocolos institucionais ou avaliação clínica.
      </p>
      {aoNavegar && (
        <button
          type="button"
          className="botao-secundario"
          style={{ marginTop: "16px" }}
          onClick={() => aoNavegar("Início")}
        >
          Voltar ao início
        </button>
      )}
    </section>
  );
}