const express = require("express");
const router = express.Router();
const placeController = require("../controllers/placeController");

router.get("/", placeController.getAllPlace);
router.get("/:id", placeController.getPlaceById);
router.post("/", placeController.createPlace);
router.put("/:id", placeController.updatePlace);
router.delete("/:id", placeController.deletePlaceById);

module.exports = router;
