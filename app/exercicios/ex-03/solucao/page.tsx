"use client";

// ============================================================
// SOLUÇÃO — Exercício 3
// ============================================================

import { useState } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <p>Valor: {contador}</p>

      <button onClick={() => setContador(contador + 1)}>+</button>
      <button onClick={() => setContador(contador - 1)}>-</button>
      <button onClick={() => setContador(0)}>Zerar</button>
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
