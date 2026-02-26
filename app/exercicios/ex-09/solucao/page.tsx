// ============================================================
// SOLUÇÃO — Exercício 9 (lista)
// ============================================================

import Link from "next/link";

const pessoas = [
  { id: 1, nome: "Ana Silva", profissao: "Desenvolvedora", cidade: "São Paulo" },
  { id: 2, nome: "Carlos Souza", profissao: "Designer", cidade: "Rio de Janeiro" },
  { id: 3, nome: "Maria Oliveira", profissao: "Engenheira", cidade: "Curitiba" },
  { id: 4, nome: "João Santos", profissao: "Product Manager", cidade: "Belo Horizonte" },
];

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 9 — Rotas e navegação</h1>
      <h2>Lista de pessoas</h2>

      <ul>
        {pessoas.map((pessoa) => (
          <li key={pessoa.id}>
            <Link href={`/exercicios/ex-09/solucao/pessoa/${pessoa.id}`}>
              {pessoa.nome}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
