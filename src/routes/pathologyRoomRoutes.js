const express = require("express");
const router = express.Router();
const pathologyRoomController = require("../controllers/pathologyRoomController");

router.get("/", pathologyRoomController.getAllPathologyRoom);
router.get("/:id", pathologyRoomController.getPathologyRoomById);
router.post("/", pathologyRoomController.createPathologyRoom);
router.put("/:id", pathologyRoomController.updatePathologyRoom);
router.delete("/:id", pathologyRoomController.deletePathologyRoomById);

module.exports = router;
