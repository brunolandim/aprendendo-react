// ============================================================
// SOLUÇÃO — Exercício 4
// ============================================================

const tarefas = [
  { id: 1, titulo: "Estudar React", prioridade: "alta" },
  { id: 2, titulo: "Fazer exercícios", prioridade: "média" },
  { id: 3, titulo: "Ler um livro", prioridade: "baixa" },
  { id: 4, titulo: "Organizar o quarto", prioridade: "média" },
  { id: 5, titulo: "Ligar para a família", prioridade: "alta" },
];

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 4 — Listas</h1>
      <h2>Minhas tarefas</h2>

      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            {tarefa.titulo} — prioridade: {tarefa.prioridade}
          </li>
        ))}
      </ul>
    </main>
  );
}
