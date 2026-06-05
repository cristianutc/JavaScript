const express = require("express");
const axios = require("axios");

const app = express();

const PORT = 3000;


// Ruta principal
app.get("/", (req, res) => {

    res.json({
        mensaje: "API funcionando"
    });
});


// Consumir API externa
app.get("/pokemon/:nombre", async (req, res) => {

    try {

        // Capturar parametro URL
        const nombrePokemon = req.params.nombre;

        // Consumir API externa
        const respuesta = await axios.get(

            `https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`
        );

        const pokemon = respuesta.data;

        // Respuesta personalizada
        res.json({

            id: pokemon.id,

            nombre: pokemon.name,

            altura: pokemon.height,

            peso: pokemon.weight,

            habilidad: pokemon.abilities[0].ability.name,

            imagen: pokemon.sprites.front_default
        });

    } catch(error) {

        res.status(404).json({

            error: "Pokemon no encontrado"
        });
    }
});


// Levantar servidor
app.listen(PORT, () => {

    console.log(`Servidor corriendo en puerto ${PORT}`);
});
