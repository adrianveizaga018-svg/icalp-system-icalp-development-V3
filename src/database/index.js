const { QueryTypes } = require("sequelize");

class ColegiadoModel {
  async buscarColegiados(sequelize, q) {
    return await sequelize.query(
      `SELECT * FROM colegiados 
       WHERE Nombres LIKE :q 
          OR Paterno LIKE :q 
          OR Materno LIKE :q 
          OR Matricula LIKE :q 
          OR NumeroCI LIKE :q 
       LIMIT 20`,
      {
        replacements: { q: `%${q}%` },
        type: QueryTypes.SELECT
      }
    );
  }
}

module.exports = ColegiadoModel;
