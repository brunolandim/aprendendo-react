"use client";

// ============================================================
// EXERCÍCIO 7 — useEffect: rodando código quando a página abre
// ============================================================
//
// O useEffect serve para rodar um código assim que o componente
// aparece na tela. Pensa nele como o "quando a página abrir, faça isso".
//
//   useEffect(() => {
//     // esse código roda quando o componente aparecer na tela
//   }, []);
//
// O [] no final significa "rode só uma vez, quando abrir".
//
// ---
//
// SOBRE O RELÓGIO DESTE EXERCÍCIO:
//
// Para um relógio, precisamos que algo rode a cada 1 segundo.
// Usamos o setInterval para isso — ele é como contratar um
// funcionário para bater o ponto a cada 1 segundo.
//
//   useEffect(() => {
//     // contrata o funcionário (setInterval)
//     const timer = setInterval(() => {
//       setHora(new Date().toLocaleTimeString("pt-BR"));
//     }, 1000);
//
//     // quando a página fechar, demite o funcionário
//     return () => clearInterval(timer);
//   }, []);
//
// O useEffect roda UMA VEZ e termina.
// Mas o setInterval que ele criou continua rodando sozinho,
// atualizando o estado a cada segundo.
// O "return () => clearInterval(timer)" é o desligamento —
// para o timer quando o componente sair da tela.
//
// TAREFA:
//   Complete o componente "Relogio" para que:
//     1. Mostre a hora atual na tela.
//     2. Atualize a cada 1 segundo.
//     3. Pare o timer quando sair da página.
//
// DICA: new Date().toLocaleTimeString("pt-BR") → "14:32:07"
//
// ============================================================

import { useState, useEffect } from "react";

function Relogio() {
  const [hora, setHora] = useState("");

  useEffect(() => {
    // TODO: crie um setInterval que atualiza "hora" a cada 1 segundo
    // TODO: retorne uma função de limpeza com clearInterval
  }, []);

  return (
    <div>
      {/* TODO: mostre a hora atual aqui */}
      <p>Hora atual: </p>
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <h1>Exercício 7 — useEffect</h1>
      <Relogio />
    </main>
  );
}
