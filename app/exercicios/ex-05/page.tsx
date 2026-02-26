"use client";

// ============================================================
// EXERCÍCIO 5 — Mostrando coisas diferentes dependendo da situação
// ============================================================
//
// Todo app precisa mostrar coisas diferentes dependendo do que
// está acontecendo. Por exemplo:
//   - Usuário logado → mostra o nome dele
//   - Usuário deslogado → mostra o botão de entrar
//
// No React fazemos isso com condicionais dentro do JSX.
//
// FORMA 1 — Ternário: escolha entre duas opções ( ? : )
// Lê-se: "se logado, mostre isso, senão mostre aquilo"
//
//   {logado ? <p>Bem-vindo!</p> : <p>Faça login</p>}
//
// FORMA 2 — && : mostra só se for verdadeiro, sem "senão"
// Lê-se: "se temMensagem for verdadeiro, mostre isso"
//
//   {temMensagem && <p>Você tem mensagens!</p>}
//
// FORMA 3 — if/else antes do return (mais fácil de ler)
//
//   if (logado) {
//     return <p>Bem-vindo!</p>;
//   }
//   return <p>Faça login</p>;
//
// Use a forma que achar mais fácil de entender. Todas funcionam!
//
// TAREFA:
//   Complete o componente "Perfil" para que:
//     1. Quando deslogado: mostre "Você não está logado." e botão "Entrar".
//     2. Quando logado: mostre "Bem-vindo, usuário!" e botão "Sair".
//     3. Botão "Entrar" → muda logado para true.
//     4. Botão "Sair" → muda logado para false.
//
// ============================================================

import { useState } from "react";

function Perfil() {
  const [logado, setLogado] = useState(false);

  return (
    <div>
      {/* TODO: mostre conteúdo diferente dependendo de "logado" */}
      {/* Quando deslogado: botão "Entrar" + "Você não está logado." */}
      {/* Quando logado: botão "Sair" + "Bem-vindo, usuário!" */}
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 5 — Renderização condicional</h1>
      <Perfil />
    </main>
  );
}
