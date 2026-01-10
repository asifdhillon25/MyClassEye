const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  roll_no: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  department: {
    type: String,
    required: true,
  },
  password_hash: { type: String, required: true },
  year: {
    type: Number,
    required: true,
  },
  photo_url: {
    type: String,
  },
  emdedded_photo_urls: [{ type: String }],

  face_embedding: {
    type: [Number], // for face recognition model vector
    default: [],
  },
  classes_enrolled: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
    },
  ],
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active",
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Student", studentSchema);
