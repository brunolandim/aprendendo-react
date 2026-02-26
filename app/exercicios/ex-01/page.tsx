// ============================================================
// EXERCÍCIO 1 — Seu primeiro componente
// ============================================================
//
// No React, tudo é um COMPONENTE.
// Um componente é simplesmente uma função que retorna HTML.
//
// Você já tem um exemplo abaixo: o componente "Instrucoes".
// Ele é uma função que começa com letra maiúscula e retorna JSX
// (JSX = HTML que você escreve dentro do JavaScript).
//
// TAREFA:
//   1. Leia o componente "Instrucoes" e entenda como ele funciona.
//   2. Crie um componente chamado "Cartao" que mostre:
//        - Seu nome em um <h2>
//        - Sua idade em um <p>
//        - O que você quer aprender em um <p>
//   3. Use o componente <Cartao /> dentro de <main>, abaixo de <Instrucoes />.
//
// DICA: um componente novo tem essa cara:
//
//   function NomeDoComponente() {
//     return (
//       <div>
//         <h2>Olá!</h2>
//       </div>
//     );
//   }
//
// ============================================================

function Instrucoes() {
  return (
    <div>
      <h1>Exercício 1 — Seu primeiro componente</h1>
      <p>Crie um componente chamado Cartao e mostre ele aqui embaixo.</p>
    </div>
  );
}

// TODO: crie o componente "Cartao" aqui embaixo

export default function Pagina() {
  return (
    <main>
      <Instrucoes />

      {/* TODO: use o componente <Cartao /> aqui */}
    </main>
  );
}
