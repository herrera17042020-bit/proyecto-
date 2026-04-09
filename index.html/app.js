const express = require('express');

const app = express();
const PUERTO = 3000;

app.use(express.static('public'));

app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: "Hola desde el backend de la Casimiro Sotelo",
        estudiante: "Brandon herrera",
        universidad: "UNCSM",
        unidad: "Unidad II"
    });
});

app.listen(PUERTO, () => {
    console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});