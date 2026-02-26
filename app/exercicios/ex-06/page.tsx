"use client";

// ============================================================
// EXERCÍCIO 6 — Formulários: capturando o que o usuário digita
// ============================================================
//
// No React, o que o usuário digita num input fica guardado
// no estado. Pensa assim: cada tecla que ele aperta atualiza
// uma variável, e essa variável controla o que aparece no input.
//
//   const [nome, setNome] = useState("");
//
//   <input
//     value={nome}
//     onChange={(evento) => setNome(evento.target.value)}
//   />
//
// - "value={nome}" → o input sempre mostra o que está no estado
// - "onChange"     → dispara a cada tecla digitada
// - "evento.target.value" → o texto que está no input naquele momento
//
// Para enviar o formulário, usamos onSubmit no <form>:
//
//   <form onSubmit={handleSubmit}>
//
// IMPORTANTE: dentro do handleSubmit, sempre chame:
//   evento.preventDefault()
//
// Sem isso, a página recarrega e você perde tudo.
// É como segurar a porta antes de abrir — necessário sempre.
//
// TAREFA:
//   Complete o formulário para que:
//     1. O input de nome e email fiquem conectados ao estado.
//     2. Ao enviar, mostre na tela: "Olá, [nome]! Email: [email]"
//     3. Após enviar, limpe os campos.
//
// ============================================================

import { useState } from "react";

export default function Pagina() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  function handleSubmit(evento:any) {
    evento.preventDefault();

    // TODO: guarde a mensagem "Olá, [nome]! Email: [email]" no estado
    // TODO: limpe os campos nome e email
  }

  return (
    <main>
      <h1>Exercício 6 — Formulários</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          {/* TODO: torne este input controlado */}
          <input type="text" placeholder="Seu nome" />
        </div>

        <div>
          <label>Email:</label>
          {/* TODO: torne este input controlado */}
          <input type="email" placeholder="Seu email" />
        </div>

        <button type="submit">Enviar</button>
      </form>

      {/* TODO: mostre a mensagem aqui quando ela existir */}
    </main>
  );
}
