const express = require("express");
const router = express.Router();
const inspectionStatusController = require("../controllers/inspectionStatusController");

router.get("/", inspectionStatusController.getAllInspectionStatus);
router.get("/:id", inspectionStatusController.getInspectionStatusById);
router.post("/", inspectionStatusController.createInspectionStatus);
router.put("/:id", inspectionStatusController.updateInspectionStatus);
router.delete("/:id", inspectionStatusController.deleteInspectionStatusById);

module.exports = router;
