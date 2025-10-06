const express = require('express');
const { AporteController } = require('../controllers/aporte.controller');
const { checkRole } = require('../utils/checkRoles.utils');  // Asegúrate de importar el middleware

const router = express.Router();
const aporte = new AporteController();

// Aportes página
router.get('/aportes', checkRole(["Administrador", "Cajero", "Contador","Gerencia","Postgrado"]), aporte.getAportes);
router.get('/aportes-por-cobrador', checkRole(["Administrador","Cajero","Gerencia","Postgrado"]), aporte.getAportesPorCobrador);
router.get('/aportes-anulados', checkRole(["Administrador", "Cajero", "Contador","Gerencia","Postgrado"]), aporte.getAportesNull);
router.get('/aporte-mensual', checkRole(["Administrador", "Cajero", "Contador","Gerencia","Postgrado"]), aporte.getAportesMensual);
router.get('/aporte-cobrador', checkRole(["Administrador","Cobrador", "Cajero", "Contador","Gerencia","Postgrado"]), aporte.getAportesCobrador);

// Aportes API
router.get('/contributionPorCobrador', checkRole(["Administrador","Cajero","Gerencia","Contador","Postgrado","Cobrador"]),  aporte.getContributionPorCobrador);
router.get('/contribution', checkRole(["Administrador", "Cajero",  "Cobrador","Contador","Gerencia","Postgrado","Cobrador"]),  aporte.getContribution);
router.get('/contributions', checkRole(["Administrador", "Cajero", "Contador","Colegiados","Gerencia","Postgrado","Cobrador"]), aporte.getContributionsMensual);
router.get('/contributionsCobrador', checkRole(["Administrador", "Cajero", "Contador","Gerencia","Postgrado","Cobrador"]), aporte.getContributionsCobrador);
router.get('/contribution/voiding', checkRole(["Administrador", "Cajero", "Contador","Gerencia","Postgrado","Cobrador"]), aporte.getContributionNull);
router.get('/contributions/:id', checkRole(["Administrador", "Cajero", "Contador", "Gerencia","Cobrador","Colegiados","Tribunal","Postgrado"]), aporte.getContributions);
router.post('/contributions', checkRole(["Administrador", "Cajero", "Contador", "Gerencia","Cobrador","Postgrado"]), aporte.postContributions);
router.patch('/contributions/:id/delete', checkRole(["Administrador", "Cajero", "Gerencia","Contador","Postgrado"]), aporte.patchNullContributions);
router.delete('/contributions/:id', checkRole(["Administrador", "Cajero", "Contador","Gerencia","Postgrado"]), aporte.deleteContributions);

module.exports = router;
