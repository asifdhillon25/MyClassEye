const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const globalErrorHandler = require("./middleware/errorHandler");
const AppError = require("./utils/AppError");

const app = express();

// =======================
// Middleware setup
// =======================
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// CORS setup
app.use(
  cors({
    origin: ["http://localhost:5173", "http://192.168.0.110:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// =======================
// Routes
// =======================
app.get("/", (req, res) => {
  res.send("🚀 Server is up and running!");
});


// API routes here 
app.use("/api/users", require("./routes/user.route"));
app.use("/api/teachers", require("./routes/teacher.route"));
app.use("/api/students", require("./routes/student.route"));
app.use("/api/auth", require("./routes/auth.route"));




// =======================
// Handle unknown routes (404)
// =======================
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// =======================
// Global error handler (must be last)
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
  .catch((error) => {
    console.error("❌ Failed to connect to database:", error);
  });
