// controllers/auth.controller.js
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const AppError = require("../utils/AppError");



// Login controller
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return next(new AppError("Email and password are required", 400));

    const user = await User.findOne({ email });
    if (!user) return next(new AppError("Invalid credentials", 401));

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return next(new AppError("Invalid credentials", 401));

    // Sign JWT
    const token = generateToken(user);

    // Exclude password_hash from response
    const { password_hash, ...userData } = user._doc;

    res.status(200).json({
      status: "success",
      message: "Login successful",
      token,
      data: { user: userData },
    });
  } catch (err) {
    next(err);
  }
}


module.exports = { login };
