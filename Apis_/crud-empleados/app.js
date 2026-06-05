const express = require("express");
const cors = require("cors");

const conexion = require("./db");

const app = express();

app.use(cors());

app.use(express.json());

const PORT = 3000;


app.use(
    express.static("public")
);

//GET ver empleados

app.get("/empleados", async (req, res) => {

    try {

        const [rows] =
            await conexion.query(
                "SELECT * FROM empleados"
            );

        res.json(rows);

    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Error al consultar empleados"
        });
    }
});

//POST agregar empleado
app.post("/empleados", async (req, res) => {

    try {

        const {
            nombre,
            puesto,
            salario
        } = req.body;

        const [resultado] =
        await conexion.query(

            `INSERT INTO empleados
            (nombre, puesto, salario)
            VALUES (?, ?, ?)`,

            [
                nombre,
                puesto,
                salario
            ]
        );

        res.json({
            mensaje: "Empleado agregado",
            id: resultado.insertId
        });

    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Error al agregar empleado"
        });
        
    }
});

//DELETE eliminar empleado
app.delete("/empleados/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const [resultado] =
        await conexion.query(

            "DELETE FROM empleados WHERE id = ?",

            [id]
        );

        res.json({
            mensaje: "Empleado eliminado"
        });
    } catch(error) {
        console.error(error);

        res.status(500).json({
            error: "Error al eliminar empleado"
        });
        
    }
});

//PUT actualizar empleado
app.put("/empleados/:id", async (req, res) => {
    
    try {

        const id = req.params.id;

        const {
            nombre,
            puesto,
            salario
        } = req.body;

        const [resultado] = await conexion.query(

            `UPDATE empleados
            SET nombre = ?,
                puesto = ?,
                salario = ?
            WHERE id = ?`,

            [
                nombre,
                puesto,
                salario,
                id
            ]
        );

        res.json({
            mensaje: "Empleado actualizado"
        });
    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Error al actualizar empleado"
        });
        
    }
});

//Levantamos el Servidor:
app.listen(PORT, () => {

    console.log(`Servidor ejecutandose en puerto ${PORT}`);
});