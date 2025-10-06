const ColegiadoModel = require("../models/colegiado.model.js");
const PdfGenerator = require("../models/pdfGenerator.model.js");
const { transformarJson } = require("./aporte.controller.js");

// 👇 SOLO UNA IMPORTACIÓN DEL MODELO
const db = require("../database"); // 👈 importa index.js que exporta sequelize y modelos
const { Op } = require("sequelize");



const colegiado = new ColegiadoModel();
const pdf = new PdfGenerator();

class ColegiadoController {
  getColegiados(req, res) {
    const { user } = req.session;
    if (!user) return res.redirect("/");
    res.render("colegiados/colegiados", { title: "Colegiados", user });
  }


  getColegiadosPorFecha(req, res) {
    const { user } = req.session;
    if (!user) return res.redirect("/");
    res.render("colegiados/colegiadoFecha", {
      title: "Colegiados por Fecha",
      user,
    });
  }

  getColegiadosAlDia(req, res) {
    const { user } = req.session;
    if (!user) return res.redirect("/");
    res.render("colegiados/colegiadoDia", { title: "Colegiados al día", user });
  }

  getColegiadosGestion(req, res) {
    const { user } = req.session;
    if (!user) return res.redirect("/");
    res.render("colegiados/colegiadoGestion", {
      title: "Colegiados al día",
      user,
    });
  }

  getColegiadosProvicion(req, res) {
    const { user } = req.session;
    if (!user) return res.redirect("/");
    res.render("colegiados/colegiadoProvicion", {
      title: "Colegiados por provición",
      user,
    });
  }

  async getColegiado(req, res) {
    const { user } = req.session;
    const { id } = req.params;

    if (!user) return res.redirect("/");

    try {
      const result = await colegiado.getOneUser(id);
      if (!result)
        return res.status(404).render("404", {
          message: "Pagina no encontrada",
          title: "Pagina no encontrada",
          user,
        });

      res.render("colegiados/colegiadoOne", {
        title: "Colegiado",
        user,
        result,
      });
    } catch (error) {
      console.error("Error:", error);
      res.status(500).send("Hubo un error al procesar la solicitud");
    }
  }

  async getCollegiatesPdf(req, res) {
    const { id } = req.params;
    const { user } = req.session;
    const result = await pdf.generatePdf(id, res, user.name || user.correo);
  }

  async getCollegiates(req, res) {
    const result = await colegiado.getUsers(req.query);
    const { user } = req.session;
    if (!user) return res.redirect("/");
    try {
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener los usuarios", error });
    }
  }

  async getCollegiatesDate(req, res) {
    const result = await colegiado.ObtenerColegiadosPorFecha(req.query);
    const { user } = req.session;
    if (!user) return res.redirect("/");
    try {
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener los usuarios", error });
    }
  }

  async getCollegiatesAdmin(req, res) {
    const result = await colegiado.getUsersAdmin(req.query);
    const { user } = req.session;
    if (!user) return res.redirect("/");
    try {
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener los usuarios", error });
    }
  }

  async getCollegiatesExpediente(req, res) {
    const { ColegiadoId: id, Estado, expedienteObservacion, Fecha } = req.body;
    const { filename } = req.file;

    const Observacion = expedienteObservacion
      ? `${expedienteObservacion} Suspendido hasta: ${Fecha}`
      : `Suspendido hasta: ${Fecha}`;
    const patch = await colegiado.patchUsersExpediente(id, filename, Estado, Observacion);
    if (patch) {
      return res.redirect("/colegiado/" + req.body.ColegiadoId);
    }
  }

  async getCollegiatesExpedienteActivate(req, res) {
    const id = req.body.ColegiadoId;
    const Estado = req.body.Estado;
    const Observacion = req.body.Fecha;
    const patch = await colegiado.patchUsersExpedienteActivate(id, Estado, Observacion);
    if (patch) {
      return res.redirect("/colegiado/" + req.body.ColegiadoId);
    }
  }

  async getCollegiateByDay(req, res) {
    const result = await colegiado.getUsersByDay(req.query);
    const users = Array.isArray(result.users)
      ? result.users.map((item) => transformarJson(item))
      : [transformarJson(result.users)];
    res.json({
      users,
      total: result.total,
      pages: result.totalPages,
      currentPage: result.currentPage,
    });
  }

  async getCollegiateByYears(req, res) {
    const result = await colegiado.getUsersByYears(req.query);
    const users = Array.isArray(result.users)
      ? result.users.map((item) => transformarJson(item))
      : [transformarJson(result.users)];
    res.json({
      users,
      total: result.total,
      pages: result.totalPages,
      currentPage: result.currentPage,
    });
  }

  async getCollegiateByProvition(req, res) {
    const result = await colegiado.getUsersByProvicion(req.query);
    const users = Array.isArray(result.users)
      ? result.users.map((item) => transformarJson(item))
      : [transformarJson(result.users)];
    res.json({
      users,
      total: result.total,
      pages: result.totalPages,
      currentPage: result.currentPage,
    });
  }

  async getCollegiate(req, res) {
    const { id } = req.params;
    const result = await colegiado.getOneUser(id);
    res.json(result);
  }

  async postCollegiate(req, res) {
    const { user } = req.session;
    const result = await colegiado.postUser(req.body, user.name || user.correo);
    res.json(result);
  }

  async patchCollegiate(req, res) {
    const { user } = req.session;
    const { id } = req.params;
    const result = await colegiado.updateUser(id, req.body, user.name || user.correo);
    res.json(result);
  }

  async patchUploads(req, res) {
    const { user } = req.session;
    const { id } = req.params;
    const { Archivo } = req.body;
    let result;
    if (req.body.foto)
      result = await colegiado.updateFoto(
        req.file.filename,
        id,
        user.name || user.correo,
        Archivo
      );
    if (req.body.firma)
      result = await colegiado.updateFirma(
        req.file.filename,
        id,
        user.name || user.correo,
        Archivo
      );
    res.json(result);
  }

  deleteCollegiate(req, res) {
    res.send("eliminar del colegiado");
  }

  // =========================================================
  // 🔹 Versiones PÚBLICAS para Flutter / web sin login
  // =========================================================
  
    async buscarColegiados(req, res) {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: "Debe enviar un término de búsqueda (?q=...)" });
    }

    const results = await db.Colegiado.buscarColegiados(db.sequelize, q);

    return res.json({ results });
  } catch (error) {
    console.error("Error en buscarColegiados:", error);
    return res.status(500).json({ message: "Error en la búsqueda de colegiados" });
  }
}
}

module.exports = new ColegiadoController();
