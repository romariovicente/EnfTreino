export default function Comunicacao() {
  return (
    <section className="cartao">
      <h2>Comunicação na prática</h2>
      <p>
        Transmitir informações de forma objetiva e confirmar o entendimento ajuda a reduzir ruídos no trabalho em equipe.
      </p>

      <div className="cartao" style={{ marginTop: "14px", backgroundColor: "#f0fdfa" }}>
        <h3>O que fazer?</h3>
        <ul style={{ marginLeft: "20px", marginTop: "8px" }}>
          <li>Usar linguagem clara, direta e organizada por tópicos.</li>
          <li>Confirmar se os pontos principais foram compreendidos.</li>
          <li>Registrar dúvidas ou pendências de forma objetiva.</li>
        </ul>
      </div>

      <div className="cartao" style={{ backgroundColor: "#fffbeb" }}>
        <h3>O que evitar?</h3>
        <ul style={{ marginLeft: "20px", marginTop: "8px" }}>
          <li>Transmitir relatos vagos ou apressados sem dados essenciais.</li>
          <li>Presumir que o colega interpretou tudo da mesma maneira.</li>
        </ul>
      </div>
    </section>
  );
}