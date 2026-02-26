// ============================================================
// EXERCÍCIO 9 — Rotas e navegação no Next.js
// ============================================================
//
// No Next.js, cada arquivo "page.tsx" dentro da pasta "app"
// vira automaticamente uma rota. Você já usou isso nos
// exercícios anteriores sem perceber!
//
// Para navegar entre páginas, usamos o componente <Link>
// do Next.js. Ele é como o <a> do HTML, mas sem recarregar
// a página (navegação instantânea).
//
//   import Link from "next/link";
//
//   <Link href="/outra-pagina">Ir para outra página</Link>
//
// ROTAS DINÂMICAS:
// E se você quiser uma rota que muda dependendo de um ID?
// Por exemplo: /pessoa/1, /pessoa/2, /pessoa/3...
//
// No Next.js, você cria uma pasta com colchetes: [id]
// O arquivo dentro vira uma rota dinâmica:
//
//   app/pessoa/[id]/page.tsx → /pessoa/1, /pessoa/2...
//
// Na página dinâmica, você recebe o "id" via props:
//
//   export default function Pagina({ params }) {
//     return <p>ID: {params.id}</p>;
//   }
//
// TAREFA — Parte 1 (este arquivo):
//   1. Importe o componente Link do Next.js.
//   2. Renderize a lista de pessoas abaixo.
//   3. Cada nome deve ser um <Link> que leva para /exercicios/ex-09/pessoa/[id]
//
// TAREFA — Parte 2 (arquivo pessoa/[id]/page.tsx):
//   Abra o arquivo em: exercicios/ex-09/pessoa/[id]/page.tsx
//   e siga as instruções de lá.
//
// ============================================================

// TODO: importe Link do "next/link"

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
            {/* TODO: troque este <span> por um <Link> que leva para */}
            {/* /exercicios/ex-09/pessoa/{pessoa.id} */}
            <span>{pessoa.nome}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
