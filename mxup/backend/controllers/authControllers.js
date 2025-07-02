const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // create a new user
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const generateToken = (userId) => {
  const token = jwt.sign({ id: userId }, "MxupSecretKey", { expiresIn: "12h" });
  console.log("Token generated for user:", userId);
  return token;
};

exports.login = async (req, res) => {
  console.log("Received body:", req.body);
  const { email, password } = req.body;

  try {
    //check if the user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }
    //check if the password is correct
    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }
    //generate a token
    const token = generateToken(user._id);

    res.status(200).json({
      message: "login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
