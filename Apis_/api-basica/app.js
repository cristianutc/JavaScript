const express = require("express");

const app = express();

const PORT = 3000;

//Ruta principal
app.get("/", (req, res) => {

    res.json({
        mensaje: "Servidor funcionando"
    });
});

//Ruta usuarios
app.get("/usuarios", (req, res) => {

    const usuarios = [

        {
            id: 1,
            nombre: "Cristian"
        },
    {
        id: 2,
        nombre: "Ana"
    }
    ];

    res.json(usuarios);
});

//Levantar servidor
app.listen(PORT, () => {

    console.log(`Servidor corriendo en puerto ${PORT}`);
});