// ============================================================
// EXERCÍCIO 2 — Props: personalizando um componente
// ============================================================
//
// No exercício anterior seu Cartao sempre mostrava os mesmos dados.
// Isso é como ter um carimbo que só escreve "João" — não serve para
// mais ninguém.
//
// Props resolvem isso. Pensa em props como as informações que você
// preenche num formulário: você usa o mesmo formulário, mas cada
// pessoa coloca dados diferentes.
//
// Sem props → componente engessado:
//
//   function Cartao() {
//     return <h2>João</h2>;   // sempre João, para sempre
//   }
//
// Com props → componente flexível:
//
//   function Cartao(props) {
//     return <h2>{props.nome}</h2>;   // mostra o que você passar
//   }
//
//   <Cartao nome="João" />    → mostra "João"
//   <Cartao nome="Maria" />   → mostra "Maria"
//
// As chaves { } são a forma de colocar JavaScript dentro do HTML.
// {props.nome} significa "coloque aqui o valor de props.nome".
//
// TAREFA:
//   1. Complete o componente "Cartao" para exibir: nome, idade e cidade.
//   2. Use o componente 3 vezes com dados de pessoas diferentes.
//
// ============================================================
// aproveite e implemente o props

function Cartao(props:any) {
  return (
    <div>
      {/* TODO: use props.nome, props.idade e props.cidade aqui */}
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 2 — Props</h1>

      {/* TODO: renderize 3 cartões com dados diferentes */}
      {/* Exemplo: <Cartao nome="João" idade={20} cidade="São Paulo" /> */}
    </main>
  );
}
