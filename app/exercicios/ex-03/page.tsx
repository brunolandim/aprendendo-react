"use client";

// ============================================================
// EXERCÍCIO 3 — useState: fazendo a tela reagir
// ============================================================
//
// Até agora a tela era estática — como uma foto.
// O useState transforma ela num vídeo: as coisas mudam.
//
// Pensa assim: o useState é uma caixinha com duas coisas dentro:
//   1. O valor guardado
//   2. Uma função para trocar esse valor
//
//   const [contador, setContador] = useState(0);
//             ↑            ↑                ↑
//         o valor      "quero trocar"    valor inicial
//
// Toda vez que você usa "setContador", o React automaticamente
// atualiza a tela com o novo valor. Você não precisa fazer nada.
//
// Exemplo:
//
//   <button onClick={() => setContador(contador + 1)}>
//     Clique aqui
//   </button>
//
// Cada clique chama setContador → o valor aumenta → tela atualiza.
//
// IMPORTANTE: o "use client" no topo do arquivo é obrigatório
// sempre que você usar useState no Next.js.
//
// TAREFA:
//   Complete o componente "Contador" para que:
//     1. Mostre o número atual na tela.
//     2. O botão "+" aumente o número em 1.
//     3. O botão "-" diminua o número em 1.
//     4. O botão "Zerar" volte para 0.
//
// ============================================================

import { useState } from "react";

function Contador() {
  // TODO: crie o estado "contador" com valor inicial 0

  return (
    <div>
      {/* TODO: mostre o valor do contador aqui */}
      <p>Valor: </p>

      {/* TODO: faça cada botão funcionar */}
      <button>+</button>
      <button>-</button>
      <button>Zerar</button>
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 3 — useState</h1>
      <Contador />
    </main>
  );
}
