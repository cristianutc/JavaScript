//crea un tablero de ajedres de 8 x 8

let tamaño = 8;

	for(let i = 0; i < tamaño; i++){
	let guardar = "";
		for(let j = 0; j < tamaño; j++){
        if((i + j) % 2 === 0){

        guardar += "#";
        }else{
        guardar += " ";
		}
	}
	console.log(guardar);
}
