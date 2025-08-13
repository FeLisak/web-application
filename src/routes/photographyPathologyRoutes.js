const express = require("express");
const router = express.Router();
const photographyPathologyController = require("../controllers/photographyPathologyController");

router.get("/", photographyPathologyController.getAllPhotographyPathology);
router.get("/:id", photographyPathologyController.getPhotographyPathologyById);
router.post("/", photographyPathologyController.createPhotographyPathology);
router.put("/:id", photographyPathologyController.updatePhotographyPathology);
router.delete(
  "/:id",
  photographyPathologyController.deletePhotographyPathologyById
);

module.exports = router;
