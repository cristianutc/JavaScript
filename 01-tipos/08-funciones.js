//una funcion se define como bloques de codigo
function saludo() {
  console.log("hola mundo");
}

saludo();

function suma(a, b) {
  return a + b;
}

//let sum = suma();
//console.log(suma());

//en la funcion podemos pasar un numero gracias a los parametros o argumentos
//console.log(suma(5, 8));
let resultado = suma(20, 30);

console.log(resultado);
console.log(typeof suma);
