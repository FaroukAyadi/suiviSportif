require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");

const connectDB = require("./src/config/db"); 

const adminExerciceRoutes = require("./src/routes/web/exerciceRoutes");
const mobileExerciceRoutes = require("./src/routes/mobile/exerciceRoutes");
const infoRoutes = require("./src/routes/mobile/informationsPersonnellesRoutes");
const routineRoutes = require("./src/routes/mobile/routineRoutes");
const seanceRoutes = require("./src/routes/mobile/seanceRoutes");
const analyseSeanceRoutes = require("./src/routes/mobile/analyseSeanceRoutes");
const seanceExerciceRoutes = require("./src/routes/mobile/seanceExerciceRoutes");
const adminAuthRoutes = require("./src/routes/web/authRoutes");
const sportifAuthRoutes = require("./src/routes/mobile/authRoutes");

const swaggerDocs = require("./src/config/swaggerConfig");

const app = express();

connectDB();

swaggerDocs(app);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "supersecretadmin",
    resave: false,
    saveUninitialized: false,
  })
);

app.use("/api/auth", sportifAuthRoutes);
app.use("/admin", adminAuthRoutes);
app.use("/admin/exercices", adminExerciceRoutes);
app.use("/api/exercices", mobileExerciceRoutes);
app.use("/api/informations", infoRoutes);
app.use("/api/routines", routineRoutes);
app.use("/api/seances", seanceRoutes);
app.use("/api/seanceExercice", seanceExerciceRoutes);
app.use("/api/analyses", analyseSeanceRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
  console.log(`Swagger -> http://localhost:${PORT}/api-docs`);
});
