let valorTotal = Number(prompt("Informe o valor total da conta: "));
let numeroClientes = Number(prompt("Informe quantas pessoas irão dividir: "));

let valorPorCliente = valorTotal / numeroClientes;

alert("Cada pessoa deverá pagar o seguinte valor: " + valorPorCliente);