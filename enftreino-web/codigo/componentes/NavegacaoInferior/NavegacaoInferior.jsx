export default function NavegacaoInferior({ abaAtiva, aoSelecionar }) {
  const itens = ["Início", "Aprender", "Praticar", "Progresso", "Perfil"];

  return (
    <nav className="navegacao-inferior" aria-label="Navegação principal">
      {itens.map((item) => (
        <button
          key={item}
          type="button"
          className={`botao-nav ${abaAtiva === item ? "ativo" : ""}`}
          onClick={() => aoSelecionar(item)}
          aria-current={abaAtiva === item ? "page" : undefined}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}