//crea el pino completo

let resultado = "";
let tamaño = 8;

	for(let i = 0; i < tamaño; i++){
		resultado = "";
			for(let j = 0; j < tamaño - i; j++){
		resultado += " ";
		}
				for(let j = 0; j < 2 * i - 1; j++){
		resultado += "*";
	}
			console.log(resultado);
}
