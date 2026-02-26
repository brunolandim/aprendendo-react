// ============================================================
// SOLUÇÃO — Exercício 2
// ============================================================

function Cartao(props) {
  return (
    <div>
      <h2>{props.nome}</h2>
      <p>Idade: {props.idade}</p>
      <p>Cidade: {props.cidade}</p>
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 2 — Props</h1>

      <Cartao nome="João" idade={20} cidade="São Paulo" />
      <Cartao nome="Maria" idade={25} cidade="Rio de Janeiro" />
      <Cartao nome="Pedro" idade={18} cidade="Belo Horizonte" />
    </main>
  );
}
