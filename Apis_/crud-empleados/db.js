const mysql = require("mysql2/promise");

const conexion = mysql.createPool({

    host: "localhost",

    user: "api_user",

    password: "123456",

    database: "empresa"
});

module.exports = conexion;