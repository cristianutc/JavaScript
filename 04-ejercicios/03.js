/* indice validar que no sea menor a cero y que el elemento exista
en el array */

function getbyIdx(arr, idx) {
  if (idx < 0 || arr.length <= idx) {
    return "Elmento no existe";
  } else {
    return arr[idx];
  }
}

let resultado = getbyIdx([1, 2, 3], 0);
console.log(resultado);
