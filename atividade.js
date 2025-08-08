//1.Ler nome e idade e exibir a mensagem personalizada

function bemVindo(nome, idade) {
    return `Bem vindo, ${nome}, ao idade de ${idade}!`;
}
console.log(bemVindo("Ana", "20"));

//2.Ler um programa que calcule a soma dos números de 1 a 100
let soma = 0;
for(let i =1; i <= 100; i++){
    soma =+ i;
    console.log(soma)
}


//3.ler uma função que recebeba um array de números e retornar o maior valor
function MaiorValor(array) {
  if (!array || array.length === 0) {
    return undefined;
  }
  return Math.max(...array);
}
const valor = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const maior = MaiorValor(valor)
console.log(maior);

//4.Ler um objeto para representar um carro com propriedade com marca,modelo e ano
const carro = {
    marca:"Fiat",
    modelo:"Pulse",
    ano:2025
};
console.log(`\nCarro: ${carro.marca} ${carro.modelo}, ano ${carro.ano}`);