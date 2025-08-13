const express = require("express");
const router = express.Router();
const inspectionTypeController = require("../controllers/inspectionTypeController");

router.get("/", inspectionTypeController.getAllInspectionType);
router.get("/:id", inspectionTypeController.getInspectionTypeById);
router.post("/", inspectionTypeController.createInspectionType);
router.put("/:id", inspectionTypeController.updateInspectionType);
router.delete("/:id", inspectionTypeController.deleteInspectionTypeById);

module.exports = router;
