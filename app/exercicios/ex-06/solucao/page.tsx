"use client";

// ============================================================
// SOLUÇÃO — Exercício 6
// ============================================================

import { useState } from "react";

export default function Pagina() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  function handleSubmit(evento) {
    evento.preventDefault();

    setMensagem(`Olá, ${nome}! Email: ${email}`);
    setNome("");
    setEmail("");
  }

  return (
    <main>
      <h1>Exercício 6 — Formulários</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
          />
        </div>

        <button type="submit">Enviar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </main>
  );
}
