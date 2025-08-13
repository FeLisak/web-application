require("dotenv").config();
const express = require("express");
const app = express();
const db = require("./config/database");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views/pages"));
app.use(express.static(path.join(__dirname, "views/images")));
app.use(express.urlencoded({ extended: true }));
app.use("/scripts", express.static(path.join(__dirname, "views/scripts")));

const session = require("express-session");
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

db.connect()
  .then(() => {
    console.log("[server] 🌐 Connected with PostgreSQL database!");

    app.use(express.json());

    app.use(express.static("views"));

    const frontendRoutes = require("./routes/frontRoutes");
    app.use("/", frontendRoutes);

    const apiRoute = "/api/v1";

    const userRoutes = require("./routes/userRoutes");
    app.use(`${apiRoute}/users`, userRoutes);

    const inspectionAddressRoutes = require("./routes/inspectionAddressRoutes");
    app.use(`${apiRoute}/inspectionAddress`, inspectionAddressRoutes);

    const inspectionStatusRoutes = require("./routes/inspectionStatusRoutes");
    app.use(`${apiRoute}/inspectionStatus`, inspectionStatusRoutes);

    const inspectionTypeRoutes = require("./routes/inspectionTypeRoutes");
    app.use(`${apiRoute}/inspectionType`, inspectionTypeRoutes);

    const pathologyRoutes = require("./routes/pathologyRoutes");
    app.use(`${apiRoute}/pathologies`, pathologyRoutes);

    const pathologyRoomRoutes = require("./routes/pathologyRoomRoutes");
    app.use(`${apiRoute}/pathologiesroom`, pathologyRoomRoutes);

    const photographyPathologyRoutes = require("./routes/photographyPathologyRoutes");
    app.use(`${apiRoute}/photographiespathology`, photographyPathologyRoutes);

    const photographyRoutes = require("./routes/photographyRoutes");
    app.use(`${apiRoute}/photographies`, photographyRoutes);

    const manifestationRoutes = require("./routes/manifestationRoutes");
    app.use(`${apiRoute}/manifestations`, manifestationRoutes);

    const systemRoutes = require("./routes/systemRoutes");
    app.use(`${apiRoute}/systems`, systemRoutes);

    const placeRoutes = require("./routes/placeRoutes");
    app.use(`${apiRoute}/places`, placeRoutes);

    const placeInspectionRoutes = require("./routes/placeInspectionRoutes");
    app.use(`${apiRoute}/placesInspection`, placeInspectionRoutes);

    const positionRoutes = require("./routes/positionRoutes");
    app.use(`${apiRoute}/positions`, positionRoutes);

    const appUserInspectionRoutes = require("./routes/appuserinspectionRoutes");
    app.use(`${apiRoute}/appUserInspections`, appUserInspectionRoutes);

    const inspectionRoutes = require("./routes/inspectionRoutes");
    app.use(`${apiRoute}/inspections`, inspectionRoutes);

    const roomRoutes = require("./routes/roomRoutes");
    app.use(`${apiRoute}/rooms`, roomRoutes);

    const roomInspectionRoutes = require("./routes/roomInspectionRoutes");
    app.use(`${apiRoute}/roomsInspection`, roomInspectionRoutes);

    const roominspectionRoutes = require("./routes/roomInspectionRoutes");
    app.use(`${apiRoute}/roominspections`, roominspectionRoutes);

    const userInspectionRoutes = require("./routes/appUserInspectionRoutes");
    app.use(`${apiRoute}/userinspections`, userInspectionRoutes);

    app.use((req, res, next) => {
      res.status(404).render(path.join(__dirname, "../src/views/pages/404"));
    });

    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).send("500 | Erro no servidor!");
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`[server] 🟢 Server is running on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("[server] 🔴 Failed to connect with the database:", err);
  });
