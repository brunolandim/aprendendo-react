// ============================================================
// EXERCÍCIO 4 — Listas: mostrando vários itens de uma vez
// ============================================================
//
// Imagina que você tem 100 contatos no celular.
// Seria impossível escrever o nome de cada um na mão no código.
//
// O .map() resolve isso. Ele pega uma lista e transforma
// cada item em algo visual — como uma linha numa tabela.
//
// Pensa assim: .map() é como uma máquina de estamparia.
// Você coloca a camiseta (cada item da lista), ela aplica
// o mesmo molde (o JSX) e sai uma para cada uma.
//
//   const frutas = ["Maçã", "Banana", "Laranja"];
//
//   frutas.map((fruta) => <p>{fruta}</p>)
//   → cria um <p> para cada fruta da lista, automaticamente
//
// Uma regra importante: cada item precisa de uma "key" única.
// É como um CPF — serve para o React identificar cada item.
// Use sempre o id do item quando ele existir e caso nao exista pode usar o segundo parametro do map que é o index ex: frutas.map((fruta,index) => 
//
//   frutas.map((fruta) => <p key={fruta.id}>{fruta.nome}</p>)
//
// TAREFA:
//   Você tem uma lista de tarefas pronta abaixo.
//   1. Use .map() para mostrar cada tarefa num <li>.
//   2. Coloque key={tarefa.id} em cada item.
//   3. Mostre o título e a prioridade de cada tarefa.
//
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
        {/* TODO: use .map() para renderizar as tarefas */}
        {/* Cada <li> deve mostrar o título e a prioridade */}
        {/* Não esqueça da prop key={tarefa.id} */}
      </ul>
    </main>
  );
}
