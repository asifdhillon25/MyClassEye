// controllers/userController.js
const User = require("../models/user.model");
const AppError = require("../utils/AppError");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
async function createUser(req, res, next) {
  try {
    const { username, email, password, role, linked_id } = req.body;

    if (!username || !email || !password || !role) {
      return next(new AppError("All fields are required", 400));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return next(new AppError("Email already exists", 400));

    const password_hash = await bcrypt.hash(password, 10);
    const newUser = await User.create({ username, email, password_hash, role, linked_id });

    res.status(201).json({
      status: "success",
      data: { user: newUser },
    });
  } catch (err) {
    next(err);
  }
}

async function getAllUsers(req, res, next) {
  try {
    const users = await User.find();
    res.status(200).json({
      status: "success",
      results: users.length,
      data: { users },
    });
  } catch (err) {
    next(err);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return next(new AppError("User not found", 404));

    res.status(200).json({
      status: "success",
      data: { user },
    });
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const { username, email, password, role } = req.body;
    const updates = { username, email, role };

    if (password) {
      updates.password_hash = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) return next(new AppError("User not found", 404));

    res.status(200).json({
      status: "success",
      data: { user },
    });
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return next(new AppError("User not found", 404));

    res.status(204).json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
}

async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return next(new AppError("Email and password required", 400));

    const user = await User.findOne({ email });
    if (!user) return next(new AppError("Invalid credentials", 401));

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return next(new AppError("Invalid credentials", 401));

    res.status(200).json({
      status: "success",
      message: "Login successful",
      data: { user },
    });
  } catch (err) {
    next(err);
  }
}

async function getUsersByRole(req, res, next) {
  try {
    const { role } = req.params;
    const users = await User.find({ role });

    res.status(200).json({
      status: "success",
      results: users.length,
      data: { users },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
  getUsersByRole,
};
