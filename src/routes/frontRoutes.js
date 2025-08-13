const express = require("express");
const router = express.Router();
const path = require("path");
const ensureAuthenticated = require("../middleware/auth");
const ensureAdmin = require("../middleware/ensureAdmin");
const {
  getInspectionsWithPlacesAndAddress,
  getUserInspectionIds,
  getInspectionByPlace,
} = require("../services/inspectionService");
const { getUsers } = require("../services/userService");
const { getPlacesByInspectionId } = require("../services/placeService");
const { getRoomsByPlaceId } = require("../services/roomService");
const {
  getPathologiesByRoomId,
  getPathologyById,
  getPlaceByRoom,
} = require("../services/pathologyService");
const inspectionFormService = require("../services/inspectionFormService");
const { getRoomFormData } = require("../services/roomFormService");
const placeFormService = require("../services/placeFormService");

router.get("/", (req, res) => {
  const user = req.session.user || null;

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Página Inicial",
    content: path.join(__dirname, "../views/pages/emailValidation"),
    user,
    id: user?.id || null,
    email: user?.email || null,
  });
});

router.get("/password", (req, res) => {
  const user = req.session.user || null;

  res.render("createPassword", {
    pageTitle: "Criação de Senha",
    user,
    id: user?.id || null,
    email: user?.email || null,
    errorMessage: null,
  });
});

router.get("/login", (req, res) => {
  const user = req.session.user || null;

  res.render("login", {
    pageTitle: "Página de Login",
    user,
    id: user?.id || null,
    email: user?.email || null,
  });
});

router.get("/forgotpassword", (req, res) => {
  const user = req.session.user || null;

  res.render("forgotPassword", {
    pageTitle: "Esqueci minha senha",
    user,
    id: user?.id || null,
    email: user?.email || null,
  });
});

router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Erro ao destruir a sessão:", err);
      return res.status(500).send("Erro ao sair.");
    }
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

router.get("/admin", ensureAuthenticated, ensureAdmin, (req, res) => {
  const user = req.session.user || null;

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Painel Administrativo",
    content: path.join(__dirname, "../views/pages/adminPanel"),
    user,
    id: user?.id || null,
    email: user?.email || null,
  });
});

router.get("/inspections", ensureAuthenticated, async (req, res) => {
  const user = req.session.user;
  let inspections = await getInspectionsWithPlacesAndAddress();

  if (!user.isAdmin) {
    const userInspectionIds = await getUserInspectionIds(user.id);
    const uniqueInspectionIds = [
      ...new Set(userInspectionIds.map((id) => String(id))),
    ];
    inspections = inspections.filter((inspection) =>
      uniqueInspectionIds.includes(String(inspection.id_inspection))
    );
  }

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Inspeções",
    content: path.join(__dirname, "../views/pages/inspectionsList"),
    user,
    id: user.id,
    email: user.email,
    inspections,
    isAdmin: user.isAdmin,
  });
});

router.get("/users", ensureAuthenticated, ensureAdmin, async (req, res) => {
  const user = req.session.user || null;
  const users = await getUsers();

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Usuários",
    content: path.join(__dirname, "../views/pages/usersList"),
    user,
    id: user?.id || null,
    email: user?.email || null,
    users,
  });
});

router.get("/registerUser", ensureAuthenticated, ensureAdmin, (req, res) => {
  const user = req.session.user || null;

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Registrar Usuário",
    content: path.join(__dirname, "../views/pages/registerUser"),
    user,
    email: user?.email || null,
  });
});

router.get("/buildings/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const inspectionId = req.params.id;
  const places = await getPlacesByInspectionId(inspectionId);

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Edifício",
    content: path.join(__dirname, "../views/pages/buildingsList"),
    user,
    id: user?.id || null,
    email: user?.email || null,
    places,
    inspectionId,
  });
});

router.get("/ambients/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const placeId = req.params.id;
  const inspectionId = await getInspectionByPlace(placeId);
  const rooms = await getRoomsByPlaceId(placeId);

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Ambientes",
    content: path.join(__dirname, "../views/pages/ambientsList"),
    user,
    id: user?.id || null,
    email: user?.email || null,
    rooms,
    placeId,
    inspectionId,
  });
});

router.get("/pathologies/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const roomId = req.params.id;
  const placeId = await getPlaceByRoom(roomId);
  const pathologies = await getPathologiesByRoomId(roomId);

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Registros de Patologias",
    content: path.join(__dirname, "../views/pages/pathologiesList"),
    user,
    id: user?.id || null,
    email: user?.email || null,
    pathologies,
    roomId,
    placeId,
  });
});

router.get("/registerPathology/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const roomId = req.params.id;
  const id_pathology = req.query.id_pathology;

  let prefillPathology = null;
  if (id_pathology) {
    try {
      prefillPathology = await getPathologyById(id_pathology);
    } catch (err) {
      prefillPathology = null;
    }
  }

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: id_pathology ? "Editar Patologia" : "Registrar Patologia",
    content: path.join(__dirname, "../views/pages/registerPathology"),
    user,
    roomId,
    prefillPathology,
    email: user?.email || null,
  });
});

router.get(
  "/inspectionForm",
  ensureAuthenticated,
  ensureAdmin,
  async (req, res) => {
    const user = req.session.user || null;
    const inspectionId = req.params.id;

    const formData = await inspectionFormService.getInspectionFormData(
      user,
      inspectionId
    );
    res.render(path.join(__dirname, "../views/layout/main"), {
      pageTitle: "Inspeção",
      content: path.join(__dirname, "../views/pages/inspectionForm"),
      id: user?.id || null,
      email: user?.email || null,
      ...formData,
    });
  }
);

router.get("/inspectionForm/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const inspectionId = req.params.id;

  const formData = await inspectionFormService.getInspectionFormData(
    user,
    inspectionId
  );

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Inspeção",
    content: path.join(__dirname, "../views/pages/inspectionForm"),
    id: user?.id || null,
    email: user?.email || null,
    ...formData,
  });
});

router.get("/roomForm", ensureAuthenticated, ensureAdmin, async (req, res) => {
  const user = req.session.user || null;
  const placeId = req.query.placeId || null;
  const formData = await getRoomFormData(user, null, placeId);

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Criar ambiente",
    content: path.join(__dirname, "../views/pages/ambientForm"),
    ...formData,
    roomId: null,
  });
});

router.get("/roomForm/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const roomId = req.params.id;
  const placeId = req.query.placeId || null;
  const formData = await getRoomFormData(user, roomId, placeId);

  res.render(path.join(__dirname, "../views/layout/main"), {
    pageTitle: "Editar ambiente",
    content: path.join(__dirname, "../views/pages/ambientForm"),
    ...formData,
    roomId,
  });
});

router.get("/placeForm", ensureAuthenticated, ensureAdmin, async (req, res) => {
  const user = req.session.user || null;
  const placeId = req.params.id || null;
  const inspectionId = req.query.inspectionId || null;
  const formData = await placeFormService.getPlaceFormData(
    user,
    placeId,
    inspectionId
  );

  res.render(require("path").join(__dirname, "../views/layout/main"), {
    ...formData,
    content: require("path").join(__dirname, "../views/pages/buildingForm"),
  });
});

router.get("/placeForm/:id", ensureAuthenticated, async (req, res) => {
  const user = req.session.user || null;
  const placeId = req.params.id || null;
  const inspectionId = req.query.inspectionId || null;
  const formData = await placeFormService.getPlaceFormData(
    user,
    placeId,
    inspectionId
  );

  res.render(require("path").join(__dirname, "../views/layout/main"), {
    ...formData,
    content: require("path").join(__dirname, "../views/pages/buildingForm"),
  });
});

module.exports = router;
