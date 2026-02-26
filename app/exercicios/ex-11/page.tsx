"use client";

// ============================================================
// EXERCÍCIO 11 — useContext: compartilhando dados entre componentes
// ============================================================
//
// Imagina que você mora num prédio e quer avisar todos os
// apartamentos que vai chover. Sem Context, você teria que
// bater na porta de cada um e contar. Com Context, você
// coloca um aviso no quadro do hall — todo mundo vê de uma vez.
//
// Sem Context (trabalhoso — você passa a informação por cada andar):
//
//   <Pagina tema={tema}>
//     <Header tema={tema}>
//       <Botao tema={tema} />   ← passou por 3 lugares só para chegar aqui
//     </Header>
//   </Pagina>
//
// Com Context (direto — qualquer componente pega do "quadro"):
//
//   qualquer componente pode chamar useContext e pegar o tema
//
// COMO FUNCIONA EM 3 PASSOS:
//
//   1. CRIAR o quadro de avisos:
//      const TemaContext = createContext(null);
//
//   2. COLOCAR o aviso no quadro (Provider):
//      <TemaContext.Provider value={{ tema, setTema }}>
//        <Header />
//        <Conteudo />   ← todos dentro do Provider têm acesso
//        <Rodape />
//      </TemaContext.Provider>
//
//   3. LER o aviso de qualquer componente (useContext):
//      const { tema } = useContext(TemaContext);
//
// TAREFA:
//   Você tem 3 componentes: Header, Conteudo e Rodape.
//   Todos precisam saber o tema atual (claro ou escuro).
//
//   1. Crie o TemaContext.
//   2. Envolva os componentes com o Provider passando { tema, setTema }.
//   3. Em cada componente, leia o tema com useContext.
//   4. Apenas o Header tem o botão de trocar o tema.
//
// ============================================================

import { createContext, useContext, useState } from "react";

// TODO: crie o TemaContext com createContext

function Header() {
  // TODO: leia o tema e o setTema do contexto com useContext
  return (
    <header>
      <p>Header — Tema atual: </p>
      {/* TODO: botão para trocar o tema */}
    </header>
  );
}

function Conteudo() {
  // TODO: leia o tema do contexto com useContext
  return (
    <section>
      <p>Conteúdo — Tema atual: </p>
    </section>
  );
}

function Rodape() {
  // TODO: leia o tema do contexto com useContext
  return (
    <footer>
      <p>Rodapé — Tema atual: </p>
    </footer>
  );
}

export default function Pagina() {
  const [tema, setTema] = useState("claro");

  return (
    // TODO: envolva os componentes com TemaContext.Provider
    // passando value={{ tema, setTema }}
    <main>
      <h1>Exercício 11 — useContext</h1>
      <Header />
      <Conteudo />
      <Rodape />
    </main>
  );
}
