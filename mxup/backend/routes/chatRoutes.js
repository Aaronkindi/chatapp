const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatControllers");

//Route to get all users for search
router.get("/users", chatController.getUsers);

// Route to send a friend request
router.post("/send-request", chatController.sendRequest);
router.get("/friend-requests", chatController.getFriendRequests);

// Route to accept a friend request
router.post("/accept-request", chatController.acceptFriendRequest);

// Route to reject a friend request
router.post("/reject-request", chatController.rejectFriendRequest);

//Route to display all the friends
router.get("/friends", chatController.getFriends);
module.exports = router;
