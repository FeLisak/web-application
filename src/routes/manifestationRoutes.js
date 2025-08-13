const express = require("express");
const router = express.Router();
const manifestationRoomController = require("../controllers/manifestationController");

router.get("/", manifestationRoomController.getAllManifestation);
router.get("/:id", manifestationRoomController.getManifestationBySystemId);
router.get(
  "/manifestation/:id",
  manifestationRoomController.getManifestationById
);
router.post("/", manifestationRoomController.createManifestation);
router.put("/:id", manifestationRoomController.updateManifestation);
router.delete("/:id", manifestationRoomController.deleteManifestationById);

module.exports = router;
