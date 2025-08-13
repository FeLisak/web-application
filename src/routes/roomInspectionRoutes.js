const express = require("express");
const router = express.Router();
const RoomInspectionController = require("../controllers/roomInspectionController");

router.get("/", RoomInspectionController.getAllRoomInspection);
router.get("/placeId/:id", RoomInspectionController.getPlaceByRoom);
router.get("/:id", RoomInspectionController.getRoomInspectionById);
router.post("/", RoomInspectionController.createRoomInspection);
router.put("/:id", RoomInspectionController.updateRoomInspection);
router.delete("/:id", RoomInspectionController.deleteRoomInspectionById);

module.exports = router;
