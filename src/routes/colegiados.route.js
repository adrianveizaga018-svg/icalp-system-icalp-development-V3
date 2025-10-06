const express = require("express");
const ColegiadoController = require("../controllers/colegiado.controller.js");
const { upload } = require("../utils/multier.utils");
const { checkRole } = require("../utils/checkRoles.utils");

const router = express.Router();

// Rutas para la página de colegiado
router.get(
  "/colegiados",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getColegiados(req, res)
);

router.get(
  "/colegiado/dia",
  checkRole(["Administrador", "Cobrador", "Tribunal"]),
  (req, res) => ColegiadoController.getColegiadosAlDia(req, res)
);

router.get(
  "/colegiado/gestion",
  checkRole(["Administrador", "Cobrador", "Tribunal"]),
  (req, res) => ColegiadoController.getColegiadosGestion(req, res)
);

router.get(
  "/colegiado/provicion",
  checkRole(["Administrador", "Cobrador", "Tribunal"]),
  (req, res) => ColegiadoController.getColegiadosProvicion(req, res)
);

router.get(
  "/colegiado/fecha",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal"]),
  (req, res) => ColegiadoController.getColegiadosPorFecha(req, res)
);

router.get(
  "/colegiado/:id",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getColegiado(req, res)
);

// Rutas para la API de colegiado
router.get(
  "/collegiate",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiatesAdmin(req, res)
);

router.post(
  "/collegiate/expediente",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal"]),
  upload.single("file"),
  (req, res) => ColegiadoController.getCollegiatesExpediente(req, res)
);

router.post(
  "/collegiate/expediente/activate",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal"]),
  (req, res) => ColegiadoController.getCollegiatesExpedienteActivate(req, res)
);

router.get(
  "/collegiate/date",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiatesDate(req, res)
);

router.get(
  "/collegiate/:id/pdf",
  checkRole(["Administrador", "Cobrador", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiatesPdf(req, res)
);

router.get(
  "/collegiate/day",
  checkRole(["Administrador", "Cobrador", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiateByDay(req, res)
);

router.get(
  "/collegiate/years",
  checkRole(["Administrador", "Cobrador", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiateByYears(req, res)
);

router.get(
  "/collegiate/provition",
  checkRole(["Administrador", "Cobrador", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiateByProvition(req, res)
);

router.get(
  "/collegiate/:id",
  checkRole(["Administrador", "Cobrador", "Colegiados", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.getCollegiate(req, res)
);

router.post(
  "/collegiate",
  checkRole(["Administrador", "Cobrador", "Tribunal", "Postgrado"]),
  (req, res) => ColegiadoController.postCollegiate(req, res)
);

router.patch(
  "/collegiate/:id",
  checkRole(["Administrador", "Cobrador", "Tribunal"]),
  (req, res) => ColegiadoController.patchCollegiate(req, res)
);

router.patch(
  "/collegiate/upload/:id",
  checkRole(["Administrador", "Cobrador", "Tribunal"]),
  upload.single("file"),
  (req, res) => ColegiadoController.patchUploads(req, res)
);

router.delete(
  "/collegiate/:id",
  checkRole(["Administrador", "Cobrador", "Tribunal"]),
  (req, res) => ColegiadoController.deleteCollegiate(req, res)
);

// RUTAS PÚBLICAS (sin login, para app y página libre)
router.get(
  "/api/public/colegiados/resumen",
  (req, res) => ColegiadoController.getColegiadosResumenPublicPaginated(req, res)
);

router.get(
  "/api/public/colegiados",
  (req, res) => ColegiadoController.getColegiadosResumenPublicPaginated(req, res)
);

module.exports = router;
