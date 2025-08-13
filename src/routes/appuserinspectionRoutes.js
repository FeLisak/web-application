const express = require("express");
const router = express.Router();
const appUserInspectionController = require("../controllers/appuserinspectionController");

router.get("/", appUserInspectionController.getAllAppUserInspections);
router.get("/:id", appUserInspectionController.getAppUserInspectionById);
router.post("/", appUserInspectionController.createAppUserInspection);
router.put("/:id", appUserInspectionController.updateAppUserInspection);
router.delete("/:id", appUserInspectionController.deleteAppUserInspectionById);

module.exports = router;
