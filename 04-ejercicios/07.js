// Crear un algoritmo que devuelva el
// precio del producto mas impuestos
function precioCompleto(precio, impuestos) {
  let precioReal = 0;
  precioReal = precio + precio * impuestos;
  return precioReal;
}

let resultado = precioCompleto(19.9, 0.15);
console.log(resultado);
