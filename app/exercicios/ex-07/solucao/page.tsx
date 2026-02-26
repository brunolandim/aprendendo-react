"use client";

// ============================================================
// SOLUÇÃO — Exercício 7
// ============================================================

import { useState, useEffect } from "react";

function Relogio() {
  const [hora, setHora] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setHora(new Date().toLocaleTimeString("pt-BR"));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <p>Hora atual: {hora}</p>
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 7 — useEffect</h1>
      <Relogio />
    </main>
  );
}
