// Crear algoritmo que devuelva cantidad
// de numeros positivos de un Array.
let array = [2, 5, 7, 15, -5, -100, 55];

function cuantosPositivos(arr) {
  let positivos = 0;
  for (resultados of arr) {
    if (resultados > positivos) {
      positivos++;
    }
  }
  return positivos;
}

let resultado = cuantosPositivos(array);
console.log(resultado + "");
