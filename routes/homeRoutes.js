const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const homeController = require("../controllers/homeController");

router.get("/", homeController.getHomes);

router.post("/", protect, adminOnly, homeController.addHome);
router.delete("/:id", protect, adminOnly, homeController.deleteHome);

module.exports = router;