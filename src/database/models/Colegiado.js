module.exports = (sequelize, DataTypes) => {
  const Colegiado = sequelize.define("Colegiado", {
    ColegiadoId: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      field: "ColegiadoId"   // 👈 nombre real en la BD
    },
    Nombres: { type: DataTypes.STRING },
    Paterno: { type: DataTypes.STRING },
    Materno: { type: DataTypes.STRING },
    Matricula: { type: DataTypes.STRING },
    Estado: { type: DataTypes.STRING }
  }, {
    tableName: "colegiados",
    timestamps: false
  });

  return Colegiado;
};
