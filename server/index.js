// index.js (or server.js)
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const globalErrorHandler = require("./middleware/errorHandler");
const AppError = require("./utils/AppError");

const app = express();

// =======================
// Middleware
// =======================
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); // ✅ parse cookies for protect middleware

// CORS setup
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
     "http://192.168.1.6:5173/"
    ], // your frontend URLs
    credentials: true, // ✅ must be true to send cookies
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// =======================
// Test route
// =======================
app.get("/", (req, res) => {
  res.send("🚀 Server is up and running!");
});

// =======================
// API Routes
// =======================
app.use("/api/auth", require("./routes/auth.route"));
app.use("/api/users", require("./routes/user.route"));
app.use("/api/teachers", require("./routes/teacher.route"));
app.use("/api/students", require("./routes/student.route"));
app.use("/api/classes", require("./routes/class.route"));

// =======================
// Handle unknown routes (404)
// =======================
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// =======================
// Global error handler
// =======================
app.use(globalErrorHandler);

// =======================
// Start server
// =======================
const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to database:", err);
  });
