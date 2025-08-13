const express = require("express");
const router = express.Router();
const systemController = require("../controllers/systemController");

router.get("/", systemController.getAllSystem);
router.get("/:id", systemController.getSystemById);
router.post("/", systemController.createSystem);
router.put("/:id", systemController.updateSystem);
router.delete("/:id", systemController.deleteSystemById);

module.exports = router;
