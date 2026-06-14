const express = require('express');
const app = express();

// Esto permite que el servidor entienda los datos en formato JSON que le enviamos
app.use(express.json());

// Arreglo en memoria para guardar temporalmente los reportes
let reportes = [];

// Ruta GET: Sirve para consultar todos los reportes guardados
app.get('/reportes', (req, res) => {
  res.json(reportes);
});

// Ruta POST: Sirve para registrar un nuevo reporte ciudadano
app.post('/reportes', (req, res) => {

  const reporte = {
    id: reportes.length + 1, // El ID se genera automáticamente (1, 2, 3...)
    tipo: req.body.tipo,
    descripcion: req.body.descripcion
  };

  // Guardamos el reporte dentro del arreglo
  reportes.push(reporte);

  // Respondemos confirmando que se guardó con éxito
  res.json({
    mensaje: "Reporte registrado",
    reporte: reporte
  });

});

// Configuración para que el servidor escuche en el puerto 3000
app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});