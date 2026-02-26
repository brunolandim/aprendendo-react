"use client";

// ============================================================
// EXERCÍCIO 10 — Mini-app: Lista de tarefas
// ============================================================
//
// Parabéns por chegar até aqui! Agora você vai construir seu
// primeiro mini-app completo combinando tudo que aprendeu:
//
//   - useState para guardar a lista e o input (ex-03)
//   - Formulário controlado para adicionar tarefas (ex-06)
//   - .map() para renderizar a lista (ex-04)
//   - Renderização condicional para lista vazia (ex-05)
//
// NOVO CONCEITO — Gerenciando arrays no estado:
//
// Para ADICIONAR um item ao array sem perder os anteriores:
//
//   setTarefas([...tarefas, novaTarefa]);
//
// O "..." (spread) copia todos os itens antigos e adiciona o novo.
//
// Para REMOVER um item pelo id, use .filter():
//
//   setTarefas(tarefas.filter((t) => t.id !== id));
//
// O .filter() cria um novo array só com os itens que passam
// na condição — ou seja, todos exceto o que tem o id removido.
//
// Para MARCAR como concluída (alterando um item):
//
//   setTarefas(tarefas.map((t) =>
//     t.id === id ? { ...t, concluida: !t.concluida } : t
//   ));
//
// ============================================================
//
// TAREFA:
//   Construa uma lista de tarefas com:
//
//   1. Um input + botão para adicionar nova tarefa.
//   2. A lista de tarefas, cada uma com:
//        - O texto da tarefa
//        - Um botão para marcar como concluída (toggle)
//        - Um botão para remover a tarefa
//   3. Tarefas concluídas devem aparecer com texto riscado.
//   4. Se não houver tarefas, mostre "Nenhuma tarefa ainda."
//   5. Mostre a contagem: "X tarefa(s) | Y concluída(s)"
//
// ============================================================

import { useState } from "react";

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

export default function Pagina() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim() === "") return;
    // TODO: adicione uma nova tarefa ao array "tarefas"
    // Cada tarefa tem: id (use Date.now()), texto e concluida: false
    setInput("");
  }

  function removerTarefa(id: number) {
    // TODO: remova a tarefa com o id informado
  }

  function toggleConcluida(id: number) {
    // TODO: inverta o valor de "concluida" da tarefa com o id informado
  }

  const totalConcluidas = 0; // TODO: calcule quantas tarefas estão concluídas

  return (
    <main>
      <h1>Exercício 10 — Lista de tarefas</h1>

      {/* Contagem */}
      {/* TODO: mostre "{tarefas.length} tarefa(s) | {totalConcluidas} concluída(s)" */}

      {/* Formulário para adicionar */}
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && adicionarTarefa()}
          placeholder="Nova tarefa..."
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      {/* Lista de tarefas */}
      {/* TODO: se não houver tarefas, mostre "Nenhuma tarefa ainda." */}
      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            {/* TODO: mostre o texto com risco se concluída */}
            {/* TODO: botão para toggleConcluida */}
            {/* TODO: botão para removerTarefa */}
          </li>
        ))}
      </ul>
    </main>
  );
}
