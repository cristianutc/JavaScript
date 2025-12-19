// for-in
let user = {
  id: 1,
  name: "chanchito feliz",
  age: 25,
};

for (let propiedad in user) {
  console.log(propiedad, user[propiedad]);
}
// for-of
let animales = ["chanchito feliz", "dragon", "reptar"];
for (let indice in animales) {
  console.log(indice, animales[indice]);
}
