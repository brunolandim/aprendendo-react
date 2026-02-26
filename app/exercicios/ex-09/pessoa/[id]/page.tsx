// ============================================================
// EXERCÍCIO 9 — Parte 2: Página dinâmica
// ============================================================
//
// Este arquivo representa a rota: /exercicios/ex-09/pessoa/[id]
// O [id] na pasta é substituído pelo valor real na URL.
// Ex: /pessoa/1, /pessoa/2, /pessoa/3...
//
// O Next.js passa o "id" como prop "params" para este componente.
//
// TAREFA:
//   1. Receba os params e leia o id da URL.
//   2. Use o id para encontrar a pessoa certa na lista.
//   3. Se a pessoa não existir, mostre "Pessoa não encontrada."
//   4. Se existir, mostre o nome, profissão e cidade dela.
//   5. Adicione um <Link> para voltar à lista.
//
// ============================================================

// TODO: importe Link do "next/link"

const pessoas = [
  { id: 1, nome: "Ana Silva", profissao: "Desenvolvedora", cidade: "São Paulo" },
  { id: 2, nome: "Carlos Souza", profissao: "Designer", cidade: "Rio de Janeiro" },
  { id: 3, nome: "Maria Oliveira", profissao: "Engenheira", cidade: "Curitiba" },
  { id: 4, nome: "João Santos", profissao: "Product Manager", cidade: "Belo Horizonte" },
];

export default function Pagina({ params }: { params: { id: string } }) {
  // TODO: encontre a pessoa cujo id === Number(params.id)

  // TODO: se não encontrar, retorne <p>Pessoa não encontrada.</p>

  // TODO: se encontrar, mostre os dados da pessoa
  return (
    <main>
      <h1>Detalhes da pessoa</h1>
      {/* TODO: mostre nome, profissão e cidade */}
      {/* TODO: adicione um Link para voltar: /exercicios/ex-09 */}
    </main>
  );
}
