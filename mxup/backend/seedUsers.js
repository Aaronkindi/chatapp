// seedUsers.js
import mongoose from "mongoose";
import User from "./models/User.js"; // adjust path!

mongoose
  .connect("mongodb://localhost:27017/Mxup")
  .then(async () => {
    await User.create({
      username: "testuser4",
      email: "test4@example.com",
      password: "hashedpassword",
      friends: [],
      friendRequests: { incoming: [], outgoing: [] },
    });

    console.log("Users seeded!");
    process.exit(0);
  })
  .catch((err) => console.error(err));
