"use client";

// ============================================================
// SOLUÇÃO — Exercício 8
// ============================================================

import { useState, useEffect } from "react";

type Usuario = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export default function Pagina() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((resposta) => resposta.json())
      .then((json) => {
        setUsuarios(json);
        setCarregando(false);
      })
      .catch(() => {
        setErro("Não foi possível carregar os dados.");
        setCarregando(false);
      });
  }, []);

  if (carregando) return <p>Carregando...</p>;
  if (erro) return <p>{erro}</p>;

  return (
    <main>
      <h1>Exercício 8 — Buscando dados de uma API</h1>

      <ul>
        {usuarios.map((usuario) => (
          <li key={usuario.id}>
            <strong>{usuario.name}</strong> — {usuario.email} — {usuario.phone}
          </li>
        ))}
      </ul>
    </main>
  );
}
