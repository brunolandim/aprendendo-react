"use client";

// ============================================================
// SOLUÇÃO — Exercício 11
// ============================================================

import { createContext, useContext, useState } from "react";

type TemaContextType = {
  tema: string;
  setTema: (tema: string) => void;
};

const TemaContext = createContext<TemaContextType | null>(null);

function Header() {
  const { tema, setTema } = useContext(TemaContext)!;
  return (
    <header>
      <p>Header — Tema atual: {tema}</p>
      <button onClick={() => setTema(tema === "claro" ? "escuro" : "claro")}>
        Trocar para tema {tema === "claro" ? "escuro" : "claro"}
      </button>
    </header>
  );
}

function Conteudo() {
  const { tema } = useContext(TemaContext)!;
  return (
    <section>
      <p>Conteúdo — Tema atual: {tema}</p>
    </section>
  );
}

function Rodape() {
  const { tema } = useContext(TemaContext)!;
  return (
    <footer>
      <p>Rodapé — Tema atual: {tema}</p>
    </footer>
  );
}

export default function Pagina() {
  const [tema, setTema] = useState("claro");

  return (
    <TemaContext.Provider value={{ tema, setTema }}>
      <main>
        <h1>Exercício 11 — useContext</h1>
        <Header />
        <Conteudo />
        <Rodape />
      </main>
    </TemaContext.Provider>
  );
}
