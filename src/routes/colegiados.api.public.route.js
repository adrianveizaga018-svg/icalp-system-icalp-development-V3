const express = require("express");
const ColegiadoController = require("../controllers/colegiado.controller.js"); // ya es una instancia

const router = express.Router();

// 📌 Ruta pública (con paginación y resumen)
router.get("/api/public/colegiados/resumen", (req, res) =>
  ColegiadoController.getColegiadosResumenPublicPaginated(req, res)
);

// 📌 Otra ruta pública
router.get("/api/public/colegiados", (req, res) =>
  ColegiadoController.getColegiadosResumenPublicPaginated(req, res)
);

// 📌 Buscar colegiados
router.get("/api/public/colegiados/buscar", (req, res) =>
  ColegiadoController.buscarColegiados(req, res)
);

module.exports = router;
