// controllers/auth.controller.js
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const AppError = require("../utils/AppError");

// Login controller
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) 
      return next(new AppError("Email and password are required", 400));

    const user = await User.findOne({ email });
    if (!user) 
      return next(new AppError("Invalid credentials", 401));

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) 
      return next(new AppError("Invalid credentials", 401));

    // Sign JWT
    const token = generateToken(user);

    // Set token as HttpOnly cookie
    
    res.cookie("token", token, {
      httpOnly: true, // JS cannot access this cookie
        secure: process.env.NODE_ENV === "production" ? true : false,
// only over HTTPS in prod
      sameSite: "none", // required if frontend and backend are on different ports/domains
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    // Exclude password_hash from response
    const { password_hash, ...userData } = user._doc;

    // Send minimal data in JSON body
    res.status(200).json({
      status: "success",
      message: "Login successful",
      data: { user: userData }, // frontend can store this in Redux
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { login };
