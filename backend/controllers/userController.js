const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

exports.createUser = async (req, res) => {
  try {
    const { full_name, email, password, role } = req.body;

    // Validate required fields
    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all required fields",
      });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = await User.create({
      full_name,
      email,
      password: hashedPassword,
      role: role || "Team Member",
      manager: req.user._id,
    });
    return res.status(201).json({
      message: "User created successufully",
      data: {
        id: newUser._id,
        full_name: newUser.full_name,
        email: newUser.email,
        // password: newUser.password,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error creating user",
    });
  }
};

// getUsers
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 });
    return res.status(200).json(users);
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error fetching users",
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    return res.status(200).json({
      message: "User fetched successfully",
      data: user,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error fetching user",
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, password, role } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Only Project Manager can change roles
    const isManager = req.user.role === "Project Manager";
    const isOwner = req.user._id.toString() === id;

    if (!isManager && !isOwner) {
      return res.status(403).json({
        message: "You can only update your own profile",
      });
    }

    if (!isManager && role !== undefined) {
      return res.status(403).json({
        message: "You cannot change user role",
      });
    }

    // Update full name
    if (full_name) {
      user.full_name = full_name;
    }

    // Update email
    if (email) {
      const normalizedEmail = email.toLowerCase();
      const existingUser = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: id },
      });
      if (existingUser) {
        return res.status(409).json({
          message: "Email already exists",
        });
      }
      user.email = normalizedEmail;
    }

    // Update password
    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    // Update role (Project Manager only)
    if (isManager && role !== undefined) {
      if (!["Project Manager", "Team Member"].includes(role)) {
        return res.status(400).json({
          message: "Invalid role",
        });
      }
      user.role = role;
    }
    await user.save();
    return res.status(200).json({
      message: "User updated successfully",
      data: {
        id: user._id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error updating user",
      error: err.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role === "Project Manager") {
      return res.status(403).json({
        message: "Cannot delete a Project Manager",
      });
    }

    await User.findByIdAndDelete(id);
    return res.status(200).json({
      message: "User deleted successfully",
      data: user,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: "Error deleting user",
    });
  }
};
