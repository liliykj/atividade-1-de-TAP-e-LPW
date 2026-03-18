let precoProduto = Number(prompt("Informe o valor do produto: "));

let valorAvista = precoProduto * 0.9;
let valorParcelado = precoProduto / 3;

alert("Preço final para pagamento à vista com desconto de 10%: " + valorAvista);
alert("Valor de cada prestação no parcelamento em 3 vezes: " + valorParcelado);