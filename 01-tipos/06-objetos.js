//personaje de anime

let nombre = "tanjiro camado";
let anime = "Demon Slayer";
let edad = 16;

let personaje = {
  nombre: "tanjiro camado",
  anime: "Demon Slayer",
  edad: 16,
};
console.log(personaje);
console.log(personaje.nombre);
console.log(personaje["anime"]);

personaje.edad = 13;

let llave = "edad";
personaje["llave"] = 16;

delete personaje.anime;

console.log(personaje);
