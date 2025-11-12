const pedidosJSON = `{
    "pedidos": [
      {"id": 1, "cliente": "Fernanda", "total": 120.50, "status": "entregue"},
      {"id": 2, "cliente": "Roberto", "total": 89.90, "status": "processando"},
      {"id": 3, "cliente": "Carla", "total": 45.30, "status": "entregue"}
    ]
}`

function resumoPedidos(json) {
    const dados = JSON.parse(json);
  
    let entregues = 0;
    let processando = 0;
    let total = 0;
  
    for (const pedido of dados.pedidos) {
      if (pedido.status === "entregue") {
        entregues++;
      }else if(pedido.status === "processando") {
        processando++;
      }
  
      total += pedido.total;
    }
  
    return `${entregues} pedidos entregues, ${processando} em processamento. Valor total: R$ ${total.toFixed(2)}`;
}

console.log(resumoPedidos(pedidosJSON))