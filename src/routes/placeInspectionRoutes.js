const express = require("express");
const router = express.Router();
const placeInspectionController = require("../controllers/placeInspectionController");

router.get("/", placeInspectionController.getAllPlaceInspection);
router.get("/inspectionId/:id", placeInspectionController.getInspectionByPlace);
router.get("/:id", placeInspectionController.getPlaceInspectionById);
router.post("/", placeInspectionController.createPlaceInspection);
router.put("/:id", placeInspectionController.updatePlaceInspection);
router.delete("/:id", placeInspectionController.deletePlaceInspectionById);

module.exports = router;
