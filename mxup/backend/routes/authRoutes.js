const express = require("express");
const router = express.Router();
const authController = require("../controllers/authControllers");

// User registration route
router.post("/signup", authController.signup);
// User login route
router.post("/login", authController.login);

module.exports = router;
