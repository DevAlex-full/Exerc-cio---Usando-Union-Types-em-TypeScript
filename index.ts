// Exercício: Union Types em TypeScript
// Objetivo: Criar uma variável que aceite tanto números quanto strings

// 1. Declarando uma variável com Union Type (number | string)
let valorFlexivel: number | string;

// 2. Atribuindo um valor numérico
valorFlexivel = 42;
console.log("Valor numérico:", valorFlexivel);
console.log("Tipo atual:", typeof valorFlexivel);

// 3. Atribuindo um valor string
valorFlexivel = "Olá, TypeScript!";
console.log("\nValor string:", valorFlexivel);
console.log("Tipo atual:", typeof valorFlexivel);

// Exemplo adicional: Função que aceita Union Types
function exibirMensagem(mensagem: string | number): void {
  if (typeof mensagem === "number") {
    console.log(`\nNúmero recebido: ${mensagem}`);
  } else {
    console.log(`\nTexto recebido: ${mensagem}`);
  }
}

// Testando a função com diferentes tipos
exibirMensagem(100);
exibirMensagem("Aprendendo Union Types");

// Exemplo prático: ID que pode ser número ou string
let idUsuario: number | string;

idUsuario = 12345;
console.log("\nID do usuário (numérico):", idUsuario);

idUsuario = "USR-98765";
console.log("ID do usuário (string):", idUsuario);

// Exemplo com array de Union Types
let listaMista: (number | string)[] = [1, "dois", 3, "quatro", 5];
console.log("\nLista com tipos mistos:", listaMista);