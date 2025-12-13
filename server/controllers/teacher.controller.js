// controllers/teacherController.js
const Teacher = require("../models/teacher.model");
const AppError = require("../utils/AppError");

// Create a new teacher
async function createTeacher(req, res, next) {
  try {
    const { name, email, department, designation, phone, photo_url, classes_assigned } = req.body;

    // Validate required fields
    if (!name || !email || !department) {
      return next(new AppError("Name, email, and department are required", 400));
    }

    // Check if email already exists
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return next(new AppError("Email already exists", 400));
    }

    // Create teacher
    const newTeacher = await Teacher.create({
      name,
      email,
      department,
      designation,
      phone,
      photo_url,
      classes_assigned,
    });

    res.status(201).json({
      status: "success",
      data: { teacher: newTeacher },
    });
  } catch (err) {
    next(err);
  }
}

// Get all teachers (optional ?status=active/inactive)
async function getTeachers(req, res, next) {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const teachers = await Teacher.find();
    res.status(200).json({
      status: "success",
      results: teachers.length,
      data: { teachers },
    });
  } catch (err) {
    next(err);
  }
}

// Get teacher by ID
async function getTeacherById(req, res, next) {
  try {
    const teacher = await Teacher.findById(req.params.id).populate("classes_assigned");
    if (!teacher) return next(new AppError("Teacher not found", 404));
    res.status(200).json({ status: "success", data: { teacher } });
  } catch (err) {
    next(err);
  }
}

// Update teacher by ID
async function updateTeacher(req, res, next) {
  try {
    const { name, email, department } = req.body;

    // Optional: Validate required fields if provided
    if (email) {
      const existingTeacher = await Teacher.findOne({ email, _id: { $ne: req.params.id } });
      if (existingTeacher) return next(new AppError("Email already exists", 400));
    }

    const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!teacher) return next(new AppError("Teacher not found", 404));
    res.status(200).json({ status: "success", data: { teacher } });
  } catch (err) {
    next(err);
  }
}

// Delete teacher by ID
async function deleteTeacher(req, res, next) {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) return next(new AppError("Teacher not found", 404));
    res.status(204).json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
};
