const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatControllers");

//Route to get all users for search
router.get("/users", chatController.getUsers);

module.exports = router;
