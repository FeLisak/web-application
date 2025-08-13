const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const pathologyController = require("../controllers/pathologyController");

router.get("/", pathologyController.getAllPathology);
router.get("/:id", pathologyController.getPathologyById);
router.post("/", upload.single('photo'), pathologyController.createPathology);
router.put("/:id", pathologyController.updatePathology);
router.delete("/:id", pathologyController.deletePathologyById);

module.exports = router;
