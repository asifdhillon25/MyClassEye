// controllers/studentController.js
const Student = require("../models/student.model");
const AppError = require("../utils/AppError");

// Create a new student
async function createStudent(req, res, next) {
  try {
    const {
      student_id,
      name,
      roll_no,
      email,
      department,
      year,
      photo_url,
      face_embedding,
      classes_enrolled,
      status,
    } = req.body;

    // Validate required fields
    if (!student_id || !name || !roll_no || !email || !department || !year) {
      return next(new AppError("student_id, name, roll_no, email, department, and year are required", 400));
    }

    // Check for unique fields
    const existingStudent = await Student.findOne({
      $or: [{ student_id }, { roll_no }, { email }],
    });
    if (existingStudent) {
      return next(new AppError("Student with given student_id, roll_no, or email already exists", 400));
    }

    const newStudent = await Student.create({
      student_id,
      name,
      roll_no,
      email,
      department,
      year,
      photo_url,
      face_embedding,
      classes_enrolled,
      status,
    });

    res.status(201).json({
      status: "success",
      data: { student: newStudent },
    });
  } catch (err) {
    next(err);
  }
}

// Get all students (optional ?status=active/inactive)
async function getStudents(req, res, next) {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const students = await Student.find(filter).populate("classes_enrolled");
    res.status(200).json({
      status: "success",
      results: students.length,
      data: { students },
    });
  } catch (err) {
    next(err);
  }
}

// Get student by ID
async function getStudentById(req, res, next) {
  try {
    const student = await Student.findById(req.params.id).populate("classes_enrolled");
    if (!student) return next(new AppError("Student not found", 404));
    res.status(200).json({ status: "success", data: { student } });
  } catch (err) {
    next(err);
  }
}

// Update student by ID
async function updateStudent(req, res, next) {
  try {
    const { student_id, roll_no, email } = req.body;

    // Check if unique fields are being updated
    if (student_id || roll_no || email) {
      const existingStudent = await Student.findOne({
        _id: { $ne: req.params.id },
        $or: [{ student_id }, { roll_no }, { email }],
      });
      if (existingStudent) {
        return next(new AppError("Student with given student_id, roll_no, or email already exists", 400));
      }
    }

    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) return next(new AppError("Student not found", 404));
    res.status(200).json({ status: "success", data: { student } });
  } catch (err) {
    next(err);
  }
}

// Delete student by ID
async function deleteStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return next(new AppError("Student not found", 404));
    res.status(204).json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
}

// Get students by department
async function getStudentsByDepartment(req, res, next) {
  try {
    const { department } = req.params;
    const students = await Student.find({ department }).populate("classes_enrolled");
    res.status(200).json({
      status: "success",
      results: students.length,
      data: { students },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStudentsByDepartment,
};
