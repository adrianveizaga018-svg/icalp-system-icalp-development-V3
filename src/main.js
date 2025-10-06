// Cambiar las importaciones a CommonJS
const express = require("express");
const morgan = require("morgan");
const path = require("path");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

// Rutas internas
const homeRouter = require("./routes/home.route.js");
const pageRouter = require("./routes/pages.route.js");
const authRouter = require("./routes/auth.route.js");
const aportesRouter = require("./routes/aportes.route.js");
const colegiadosRouter = require("./routes/colegiados.route.js");
const configRouter = require("./routes/config.route.js");
const userRouter = require("./routes/usuarios.route.js");
const talonarioRouter = require("./routes/talonario.route.js");
const historialRouter = require("./routes/historial.route.js");
const notaRouter = require("./routes/nota.route.js");
const denunciaRouter = require("./routes/denuncia.route.js");
const documentosRouter = require("./routes/documentos.route.js");
const arbitrajeRouter = require("./routes/arbitraje.route.js");
const chatbotRouter = require("./routes/chatbot.route.js");
const cursosRouter = require("./routes/cursos.route.js");
const backupRouter = require("./routes/backup.route.js");
const analiticasRouter = require("./routes/analiticas.route.js");
const { checkRole } = require("./utils/checkRoles.utils.js");

// Routers adicionales (públicos)
const colegiadosPublicRouter = require("./routes/colegiados.public.route.js"); 
const colegiadosApiPublicRouter = require("./routes/colegiados.api.public.route.js");

const app = express();
const PORT = process.env.PORT || 3000;

// Template engine
app.set("view engine", "ejs");

// Middleware
app.use(morgan("dev"));
app.use(express.json({ limit: "3000mb" }));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true, limit: "3000mb" }));

// Token check (no obligatorio para rutas públicas)
app.use((req, res, next) => {
  const token = req.cookies.access_token;
  req.session = { user: null };
  try {
    if (token) {
      const data = jwt.verify(token, process.env.SECRET_KEY);
      req.session.user = data;
    }
  } catch {
    req.session.user = null;
  }
  next();
});

// Routes
app.use(configRouter);
app.use(colegiadosRouter);
app.use(colegiadosPublicRouter);      // 👈 público (sin login)
app.use(colegiadosApiPublicRouter);   // 👈 API público JSON
app.use(aportesRouter);
app.use(talonarioRouter);
app.use(userRouter);
app.use(authRouter);
app.use(homeRouter);
app.use(pageRouter);
app.use(historialRouter);
app.use(notaRouter);
app.use(denunciaRouter);
app.use(arbitrajeRouter);
app.use(documentosRouter);
app.use(chatbotRouter);
app.use(cursosRouter);
app.use(backupRouter);
app.use(analiticasRouter);

// Statics
app.use("/public", express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  "/backups",
  checkRole(["Administrador"]),
  express.static(path.join(__dirname, "backups"))
);

// Not found
app.use((req, res) => {
  const { user } = req.session;
  res.status(404).render("404", {
    message: "Pagina no encontrada",
    title: "Pagina no encontrada",
    user,
  });
});

// Start
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
