const express = require("express");
const fs = require("fs");

const app = express();

const PORT = 8000;


// Ruta principal
app.get("/", (req, res) => {

    res.json({
        mensaje: "API funcionando"
    });
});


// Ruta usuarios
app.get("/usuarios", (req, res) => {

    fs.readFile("usuarios.json", "utf8", (err, data) => {

        // Error leyendo archivo
        if (err) {

            return res.status(500).json({
                error: "Error leyendo archivo JSON"
            });
        }

        // Convertir JSON texto a objeto JS
        const usuarios = JSON.parse(data);

        // Respuesta
        res.json(usuarios);
    });
});


// Levantar servidor
app.listen(PORT, () => {

    console.log(`Servidor corriendo en puerto ${PORT}`);
});