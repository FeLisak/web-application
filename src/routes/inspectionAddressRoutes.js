const express = require("express");
const router = express.Router();
const inspectionAddressController = require("../controllers/inspectionAddressController");

router.get("/", inspectionAddressController.getAllInspectionAddress);
router.get("/:id", inspectionAddressController.getInspectionAddressById);
router.post("/", inspectionAddressController.createInspectionAddress);
router.put("/:id", inspectionAddressController.updateInspectionAddress);
router.delete("/:id", inspectionAddressController.deleteInspectionAddressById);

module.exports = router;
