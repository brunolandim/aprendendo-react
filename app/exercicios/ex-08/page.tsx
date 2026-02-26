"use client";

// ============================================================
// EXERCÍCIO 8 — Buscando dados de uma API
// ============================================================
//
// Na vida real, os dados de um app não ficam no código —
// eles vêm de um servidor pela internet (chamamos isso de API).
//
// Para buscar esses dados usamos o useEffect + fetch.
// Como a busca demora um pouco, precisamos de 3 estados:
//
//   const [usuarios, setUsuarios] = useState([]);   // os dados
//   const [carregando, setCarregando] = useState(true); // ainda buscando?
//   const [erro, setErro] = useState(null);          // deu algum erro?
//
// O fluxo é sempre esse:
//   1. Página abre → carregando = true → mostra "Carregando..."
//   2. fetch busca os dados na internet
//   3a. Deu certo → salva os dados, carregando = false → mostra a lista
//   3b. Deu erro → salva o erro, carregando = false → mostra o erro
//
//   useEffect(() => {
//     fetch("https://url-da-api.com/dados")
//       .then((resposta) => resposta.json())   // transforma em JavaScript
//       .then((json) => {
//         setUsuarios(json);
//         setCarregando(false);
//       })
//       .catch(() => {
//         setErro("Não foi possível carregar.");
//         setCarregando(false);
//       });
//   }, []);
//
// Vamos usar o JSONPlaceholder: uma API gratuita com dados falsos
// perfeita para praticar. Acesse para ver o resultado:
//   https://jsonplaceholder.typicode.com/users
//
// TAREFA:
//   Complete o componente para que:
//     1. Busque os usuários da API ao abrir a página.
//     2. Mostre "Carregando..." enquanto busca.
//     3. Mostre o erro se der problema.
//     4. Mostre nome, email e telefone de cada usuário.
//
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
    // TODO: busque os dados de "https://jsonplaceholder.typicode.com/users"
    // TODO: guarde o resultado em "usuarios"
    // TODO: trate o estado "carregando" e o estado "erro"
  }, []);

  // TODO: se "carregando" for true, retorne <p>Carregando...</p>
  // TODO: se "erro" não for null, retorne <p>{erro}</p>

  return (
    <main>
      <h1>Exercício 8 — Buscando dados de uma API</h1>

      <ul>
        {/* TODO: renderize a lista de usuários com .map() */}
        {/* Mostre: nome, email e telefone de cada um */}
      </ul>
    </main>
  );
}
