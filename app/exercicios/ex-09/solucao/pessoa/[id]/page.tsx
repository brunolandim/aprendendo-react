// ============================================================
// SOLUÇÃO — Exercício 9 (página dinâmica)
// ============================================================

import Link from "next/link";

const pessoas = [
  { id: 1, nome: "Ana Silva", profissao: "Desenvolvedora", cidade: "São Paulo" },
  { id: 2, nome: "Carlos Souza", profissao: "Designer", cidade: "Rio de Janeiro" },
  { id: 3, nome: "Maria Oliveira", profissao: "Engenheira", cidade: "Curitiba" },
  { id: 4, nome: "João Santos", profissao: "Product Manager", cidade: "Belo Horizonte" },
];

export default function Pagina({ params }: { params: { id: string } }) {
  const pessoa = pessoas.find((p) => p.id === Number(params.id));

  if (!pessoa) return <p>Pessoa não encontrada.</p>;

  return (
    <main>
      <h1>{pessoa.nome}</h1>
      <p>Profissão: {pessoa.profissao}</p>
      <p>Cidade: {pessoa.cidade}</p>

      <Link href="/exercicios/ex-09/solucao">← Voltar para a lista</Link>
    </main>
  );
}
