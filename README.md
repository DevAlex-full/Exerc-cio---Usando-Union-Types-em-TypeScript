# 📘 Exercício - Union Types em TypeScript

## 🎯 Sobre o Projeto

Este repositório contém um exercício prático sobre **Union Types** em TypeScript, demonstrando como trabalhar com variáveis que podem assumir múltiplos tipos de forma segura e eficiente.

## 📋 Objetivos do Exercício

- Compreender e aplicar Union Types em TypeScript
- Declarar variáveis que aceitam múltiplos tipos (`number | string`)
- Atribuir valores diferentes em momentos distintos
- Implementar verificações de tipo em runtime
- Explorar casos de uso práticos

## 🚀 Tecnologias Utilizadas

- TypeScript
- Node.js

## 📚 Conceitos Abordados

### Union Types
Union Types permitem que uma variável aceite mais de um tipo de dado, proporcionando flexibilidade sem perder a segurança de tipos do TypeScript.

```typescript
let valorFlexivel: number | string;
valorFlexivel = 42;           // ✅ Válido
valorFlexivel = "TypeScript"; // ✅ Válido
```

## 💻 Como Executar

### Pré-requisitos

- Node.js instalado
- TypeScript instalado globalmente ou localmente

```bash
npm install -g typescript
```

### Instalação e Execução

1. Clone o repositório:
```bash
git clone https://github.com/DevAlex-full/union-types-typescript.git
cd union-types-typescript
```

2. Compile o arquivo TypeScript:
```bash
tsc exercicio.ts
```

3. Execute o arquivo JavaScript gerado:
```bash
node exercicio.js
```

**OU** execute diretamente com ts-node:
```bash
npx ts-node exercicio.ts
```

## 📂 Estrutura do Projeto

```
union-types-typescript/
│
├── exercicio.ts          # Código do exercício
├── README.md             # Documentação do projeto
└── tsconfig.json         # Configuração do TypeScript (opcional)
```

## 🎓 O que você vai aprender

1. **Declaração de Union Types**: Como usar o operador `|` para combinar tipos
2. **Flexibilidade com Segurança**: Atribuir diferentes tipos mantendo type safety
3. **Type Guards**: Verificar tipos em runtime usando `typeof`
4. **Casos Práticos**: IDs de usuário, arrays mistos e funções polimórficas

## 📖 Exemplos do Código

### Variável com Union Type
```typescript
let valorFlexivel: number | string;
valorFlexivel = 42;
console.log("Valor numérico:", valorFlexivel);

valorFlexivel = "Olá, TypeScript!";
console.log("Valor string:", valorFlexivel);
```

### Função com Union Types
```typescript
function exibirMensagem(mensagem: string | number): void {
  if (typeof mensagem === "number") {
    console.log(`Número recebido: ${mensagem}`);
  } else {
    console.log(`Texto recebido: ${mensagem}`);
  }
}
```

### Array com Tipos Mistos
```typescript
let listaMista: (number | string)[] = [1, "dois", 3, "quatro", 5];
```

## 🎯 Resultados Esperados

Ao executar o código, você verá no console:
- Valores numéricos e strings sendo atribuídos à mesma variável
- Verificações de tipo em ação
- Exemplos práticos de Union Types em diferentes contextos

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Adicionar novos exemplos

## 👨‍💻 Autor

**DevAlex**
- GitHub: [@DevAlex-full](https://github.com/DevAlex-full)

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.

---

⭐ Se este exercício foi útil para você, deixe uma estrela no repositório!

**#TypeScript #UnionTypes #Programação #DesenvolvimentoWeb**
