"use client";

// ============================================================
// SOLUÇÃO — Exercício 10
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
    setTarefas([...tarefas, { id: Date.now(), texto: input, concluida: false }]);
    setInput("");
  }

  function removerTarefa(id: number) {
    setTarefas(tarefas.filter((t) => t.id !== id));
  }

  function toggleConcluida(id: number) {
    setTarefas(
      tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  }

  const totalConcluidas = tarefas.filter((t) => t.concluida).length;

  return (
    <main>
      <h1>Exercício 10 — Lista de tarefas</h1>

      <p>
        {tarefas.length} tarefa(s) | {totalConcluidas} concluída(s)
      </p>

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

      {tarefas.length === 0 ? (
        <p>Nenhuma tarefa ainda.</p>
      ) : (
        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id}>
              <span style={{ textDecoration: tarefa.concluida ? "line-through" : "none" }}>
                {tarefa.texto}
              </span>
              <button onClick={() => toggleConcluida(tarefa.id)}>
                {tarefa.concluida ? "Desfazer" : "Concluir"}
              </button>
              <button onClick={() => removerTarefa(tarefa.id)}>Remover</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
