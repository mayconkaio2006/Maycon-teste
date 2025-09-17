var produtos = {
    nome: ["banana", "abacate", "mixirica", "melao"],
    preco: [11, 15, 9, 10]
}

var maiorPreco = produtos.preco[0];
var nomeMaisCaro = produtos.nome[0];

for (var i = 1; i < produtos.preco.length; i++) {
    if (produtos.preco[i] > maiorPreco) {
        maiorPreco = produtos.preco[i];
        nomeMaisCaro = produtos.nome[i];
    }
}

console.log("O mais caro é: " + nomeMaisCaro + " (R$" + maiorPreco + ")");
