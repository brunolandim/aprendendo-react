// ============================================================
// SOLUÇÃO — Exercício 1
// ============================================================

function Instrucoes() {
  return (
    <div>
      <h1>Exercício 1 — Seu primeiro componente</h1>
      <p>Crie um componente chamado Cartao e mostre ele aqui embaixo.</p>
    </div>
  );
}

// O componente Cartao: uma função que retorna JSX
function Cartao() {
  return (
    <div>
      <h2>Meu nome é João</h2>
      <p>Tenho 20 anos</p>
      <p>Quero aprender React!</p>
    </div>
  );
}

export default function Pagina() {
  return (
    <main>
      <Instrucoes />

      {/* Usando o componente como se fosse uma tag HTML */}
      <Cartao />
    </main>
  );
}
