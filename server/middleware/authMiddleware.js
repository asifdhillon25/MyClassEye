const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError"); // Your custom error class
const User = require("../models/User");        // Assuming you have a User model

const protect = async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user info to request object
      req.user = await User.findById(decoded.id).select("-password");
      return next();
    } catch (error) {
      return next(new AppError("Invalid or expired token", 401));
    }
  }

  if (!token) {
    return next(new AppError("Not authorized, no token provided", 401));
  }
};

module.exports = { protect };
