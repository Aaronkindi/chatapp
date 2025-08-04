const User = require("../models/User");

//Function to get all users and store them in an array
exports.getUsers = async (req, res) => {
  try {
    const search = req.query.q || ""; // Get the search query from request parameters
    console.log("Search query:", search);
    const users = await User.find(
      {
        $or: [
          { email: { $regex: search, $options: "i" } },
          { name: { $regex: search, $options: "i" } },
        ],
      },
      "-password -__v"
    ); // Exclude password and __v field

    if (!users || users.length === 0) {
      return res.status(200).json({ message: "No users found" });
    }
    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.sendRequest = async (req, res) => {
  const currentUserId = req.user.id;
  const targetUserId = req.body.targetUserId;

  try {
    // Safety check
    if (targetUserId === currentUserId) {
      return res
        .status(400)
        .json({ message: "You cannot send a friend request to yourself" });
    }

    //check if the target user is a friend or has already a friend request
    const target = await User.findById(targetUserId);
    const sender = await User.findById(currentUserId);

    if (sender.friends.includes(targetUserId)) {
      return res
        .status(400)
        .json({ message: "You are already friends with this user" });
    }
    if (sender.friendRequests.outgoing.includes(targetUserId)) {
      return res.status(400).json({
        message: "You have already sent a friend request to this user",
      });
    }
    //add the target user to the sender's outgoing requests
    //and the sender to the target's incoming requests
    const updateSender = await User.findByIdAndUpdate(
      currentUserId,
      { $addToSet: { "friendRequests.outgoing": targetUserId } },
      { new: true }
    );

    console.log("Updated sender:", updateSender);

    const updateTarget = await User.findByIdAndUpdate(
      targetUserId,
      { $addToSet: { "friendRequests.incoming": currentUserId } },
      { new: true }
    );

    console.log("Updated target:", updateTarget);

    res.status(200).json({ message: "Friend request sent successfully" });
  } catch (error) {
    console.error("Error sending friend request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
exports.getFriendRequests = async (req, res) => {
  const currentUserId = req.user.id;

  try {
    // Fetch the user to get their friend requests
    const user = await User.findById(currentUserId)
      .populate("friendRequests.incoming", "username email")
      .populate("friendRequests.outgoing", "username email");

    //check if user exists
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
      incoming: user.friendRequests.incoming,
      outgoing: user.friendRequests.outgoing,
    });
  } catch (error) {
    console.error("Error fetching friend requests:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.acceptFriendRequest = async (req, res) => {
  const currentUserId = req.user.id;
  const targetUserId = req.body.targetUserId;

  try {
    const currentUser = await User.findById(currentUserId);

    if (!currentUser) {
      return res.status(400).json({ message: "User not found" });
    }

    if (!currentUser.friendRequests.incoming.includes(targetUserId)) {
      return res
        .status(400)
        .json({ message: "No friend request from this user" });
    }

    // Add the target to friends and remove from incoming
    await User.findByIdAndUpdate(currentUserId, {
      $addToSet: { friends: targetUserId },
      $pull: { "friendRequests.incoming": targetUserId },
    });

    // Add current user to target's friends and remove from outgoing
    await User.findByIdAndUpdate(targetUserId, {
      $addToSet: { friends: currentUserId },
      $pull: { "friendRequests.outgoing": currentUserId },
    });

    res.status(200).json({ message: "Friend request accepted" });
  } catch (error) {
    console.error("Error accepting friend request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.rejectFriendRequest = async (req, res) => {
  const currentUserId = req.user.id;
  const targetUserId = req.body.targetUserId;

  try {
    const currentUser = await User.findById(currentUserId);

    if (!currentUser) {
      return res.status(400).json({ message: "User not found" });
    }

    if (!currentUser.friendRequests.incoming.includes(targetUserId)) {
      return res
        .status(400)
        .json({ message: "No friend request from this user" });
    }

    await User.findByIdAndUpdate(currentUserId, {
      $pull: { "friendRequests.incoming": targetUserId },
    });

    await User.findByIdAndUpdate(targetUserId, {
      $pull: { "friendRequests.outgoing": currentUserId },
    });

    res.status(200).json({ message: "Friend request rejected" });
  } catch (error) {
    console.error("Error rejecting friend request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
exports.getFriends = async (req, res) => {
  const currentUserId = req.user.id;
  try {
    const user = await User.findById(currentUserId).populate(
      "friends",
      "username email"
    );
    res.status(200).json({
      message: "Friends fetched successfully",
      friends: user.friends,
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.error("Error Fetching friends:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
