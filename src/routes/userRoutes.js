const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const multer = require("multer");
const upload = multer();

router.get("/", userController.getAllUser);
router.post("/email", userController.getUserByEmail);
router.get("/:id", userController.getUserById);
router.post("/", upload.none(), userController.createUser);
router.post("/createPassword/:id", userController.createPassword);
router.post("/verifyCredentials", userController.verifyUserCredentials);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUserById);

module.exports = router;
