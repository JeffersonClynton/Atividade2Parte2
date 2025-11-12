const jsonString = `{
    "usuarios": [
      {"nome": "Carlos", "email": "carlos@email.com"},
      {"nome": "Maria", "email": "maria@email.com"},
      {"nome": "João", "email": "joao@email.com"}
    ]
  }`

const dados = JSON.parse(jsonString);
  
let emails = "";
let contador = 0;
const total = dados.usuarios.length;

for (const usuario of dados.usuarios) {
    emails += usuario.email;
    contador++;
    if (contador < total) {
      emails += ", ";
    }
}

console.log("Emails:", emails)