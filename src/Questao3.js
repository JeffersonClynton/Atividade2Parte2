const produtosJSON = `{
    "produtos": [
      {"nome": "Mouse", "preco": 25.90},
      {"nome": "Teclado", "preco": 89.90},
      {"nome": "Monitor", "preco": 450.00},
      {"nome": "Cabo USB", "preco": 15.00}
    ]
}`
  
function produtosAcimaDe50(json) {
const dados = JSON.parse(json);
const resultado = [];

for (const produto of dados.produtos) {
    if (produto.preco > 50) {
    resultado.push(produto.nome);
    }
}
    return resultado;
}
  
console.log(produtosAcimaDe50(produtosJSON))