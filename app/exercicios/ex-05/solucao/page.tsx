"use client";

// ============================================================
// SOLUÇÃO — Exercício 5
// ============================================================

import { useState } from "react";

function Perfil() {
  const [logado, setLogado] = useState(false);

  return (
    <div>
      {logado ? (
        <>
          <p>Bem-vindo, usuário!</p>
          <button onClick={() => setLogado(false)}>Sair</button>
        </>
      ) : (
        <>
          <p>Você não está logado.</p>
          <button onClick={() => setLogado(true)}>Entrar</button>
        </>
      )}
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
