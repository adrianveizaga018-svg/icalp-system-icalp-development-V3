const express = require("express");
const ColegiadoController = require("../controllers/colegiado.controller.js");

const router = express.Router();

// 📌 Ruta pública para listar todos los colegiados
router.get("/public/colegiados", async (req, res) => {
  try {
    await ColegiadoController.getColegiados(req, res); // se llama directo porque es estático
  } catch (error) {
    console.error("Error al obtener colegiados:", error);
    res.status(500).json({ message: "Error al obtener colegiados" });
  }
});

// 📌 Ruta pública para obtener un colegiado por ID
router.get("/public/colegiados/:id", async (req, res) => {
  try {
    await ColegiadoController.getColegiado(req, res);
  } catch (error) {
    console.error("Error al obtener colegiado:", error);
    res.status(500).json({ message: "Error al obtener colegiado" });
  }
});

// 📌 Ruta pública para buscar colegiados por nombre, apellido, DNI o colegiatura
router.get("/public/colegiados/buscar", async (req, res) => {
  const { q } = req.query; // texto a buscar
  if (!q) {
    return res.status(400).json({ message: "Debe enviar un parámetro de búsqueda (q)" });
  }

  try {
    await ColegiadoController.buscarColegiados(q, res);
  } catch (error) {
    console.error("Error al buscar colegiados:", error);
    res.status(500).json({ message: "Error al buscar colegiados" });
  }
});

module.exports = router;
