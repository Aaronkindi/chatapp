const User = require("../models/User");

//Function to get all users and store them in an array
exports.getUsers = async (req, res) => {
  try {
    const search = req.querry.q || ""; // Get the search query from request parameters
    console.log("Search query:", search);
    const users = await User.find(
      {
        email: { $regex: search, $options: "i" }, // Case-insensitive search
      },
      "-password -__v"
    ); // Exclude password and __v field

    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
