const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { full_name, email, password } = req.body;

    // Check If The Input Fields are Valid
    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all required fiels",
      });
    }

    // Check If Email Exists in the Database
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Email Already Exists",
      });
    }

    // Hash The User's Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save The User To The Database
    const newUser = new User({
      full_name,
      email,
      password: hashedPassword,
      role: "Team Member",
      manager: req.user._id,
    });
    await newUser.save();
    return res.status(201).json({
      message: "User Create Successfully",
      newUser,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error creating user",
    });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check If the Input Fields are Valid
    if (!email || !password) {
      return res.status(400).json({
        message: "Please input Email and Password",
      });
    }

    // Check If User Exists in the Database
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // compare password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT Token
    const access_token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.SECRET_KEY || "1234!@#%<{*&)",
      {
        expiresIn: "1d",
      },
    );
    return res.status(200).json({
      message: "Login Successfully",
      data: user,
      access_token,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error during login",
    });
  }
};
