const express = require("express");
const cors = require("cors");
const conexion = require("./db");

const app = express();

app.use(express.json());

app.use(cors());

const PORT = 3000;

app.get("/", async (req, res) => {

    try {

        const [rows] = await conexion.query(
            "SELECT NOW() AS fecha"
        );

        res.json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error conectando a MySQL"
        });
    }
});

app.get("/aerolineas", async (req, res) => {

    try {

        const [rows] = await conexion.query(
            "SELECT * FROM aerolineas"
        );

        res.json(rows);

    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Error al consultar aerolineas"
        });
    }
});

app.get("/aerolineas/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const [rows] = await conexion.query(
            "SELECT * FROM aerolineas WHERE id_aerolinea = ?",
            [id]
        );

        res.json(rows);

    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Error al consultar aerolinea"
        });
    }
});

app.get("/pasajeros/buscar", async (req, res) => {

    try {

        const nombre = req.query.nombre;

        const [rows] = await conexion.query(

            "SELECT * FROM pasajeros WHERE nombre LIKE ?",

            [`%${nombre}%`]
        );

        res.json(rows);

    }catch(error) {

        console.error(error);
        
        res.status(500).json({
            error: "Error al buscar pasajeros"
        });
    }
});

app.get("/pasajeros", async (req, res) => {

    try {
        const [rows] =
        await conexion.query(
            "SELECT * FROM pasajeros;"
        );

        console.log(rows);
        res.json(rows);

    }catch(error) {
        console.error(error);

        res.status(500).json({
            error: "Error a cargar pasajeros"
        });
    }
});


app.get("/pasajeros/:id", async (req, res) => {

    const id = req.params.id;

    const [rows] =
    await conexion.query(
        "SELECT * FROM pasajeros WHERE id_pasajero = ?",
        [id]
    );

    res.json(rows);
});

//POST (insertamos pasajero)
app.post("/pasajeros", async (req, res) => {

    const {
        nombre,
        apellido,
        pasaporte,
        telefono,
        correo
    } = req.body;

    const [resultado] =
    await conexion.query(

        `INSERT INTO pasajeros
        (nombre, apellido, pasaporte, telefono, correo)
        VALUES (?, ?, ?, ?, ?)`,

        [
            nombre,
            apellido,
            pasaporte,
            telefono,
            correo
        ]
    );

    res.json({
        mensaje: "Pasajero creado",
        id: resultado.insertId
    });

});

app.delete("/pasajeros/:id", async (req, res) => {

    try {
        const id = req.params.id;

        const [resultado] = await conexion.query(

            "DELETE FROM pasajeros WHERE id_pasajero = ?",

            [id]
        );

        res.json({
            mensaje: "Pasajero eliminado",
            filas_afectadas: resultado.affectedRows
        });
    } catch(error) {
        console.error(error);

        res.status(500).json({
            error: "Error al eliminar pasajero"
        });
    }
});


app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});

