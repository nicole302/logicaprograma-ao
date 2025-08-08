
//1. Declaração Tradicional (Function Declaration)
function saudacao(nome) {
    return "Olá, " + nome + "!";   
}

console.log(saudacao("João")); // Imprime: Olá, João!

// 2. Expressão de Função (Function Expression) Só pode ser chamado
const soma = function(a, b) {
    return a + b;
};
console.log(soma(5, 3)); // 8

//3. Arrow Function (Funççao de seta) - ES6+
const multiplicar = (a, b) => {
    return a * b;
};
console.log(multiplicar(4, 2)); // 8


// Parâmentros e Argumentos
function bemVindo(nome, curso) {
    return `Bem vindo, ${nome}, ao curso de ${curso}!`;
}
console.log(bemVindo("Ana", "JavaScript"));

// Funcões sem retorno (void)
function exibirMensagem() {
    console.log("Funções são incriveis!");
}
exibirMensagem();

//Parâmetros com valor padrão
function saudacao(nome = "visitante") {
    return `Olá, ${nome}!`;
}
console.log(saudacao()); // Olá,visitante!


//Funções dentro de funções
function operaçao(a, b) {
    function somar(x, y) {
        return x + y;
    }
    return somar(a, b);
}
console.log(operacao(2, 3));  // 5


// Funções Anônimas
setTimeout(function() {
    console.log("Executado após 2 segundos");
}, 2000);