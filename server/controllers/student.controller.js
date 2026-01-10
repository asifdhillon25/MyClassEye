// controllers/studentController.js
const bcrypt = require("bcryptjs");
const Student = require("../models/student.model");
const AppError = require("../utils/AppError");

// Utility to generate next roll number
async function generateRollNo() {
  // Get the latest student
  const lastStudent = await Student.findOne({}).sort({ created_at: -1 }).exec();

  if (!lastStudent) return "E00001"; // First student

  // Extract number from last roll_no
  const lastNumber = parseInt(lastStudent.roll_no.slice(1)); // remove 'E'
  const nextNumber = (lastNumber + 1).toString().padStart(5, "0"); // e.g., 00002
  return `E${nextNumber}`;
}

// Utility to generate email based on roll_no
function generateEmail(roll_no) {
  return `${roll_no.toLowerCase()}@edu.pk`;
}

// Create a new student
// Create a new student
async function createStudent(req, res, next) {
  try {
    const { name, department, year } = req.body;

    if (!name || !department || !year) {
      return next(new AppError("Name, department, year are required", 400));
    }

    // Generate roll_no & email
    const roll_no = await generateRollNo();
    const email = generateEmail(roll_no);

    // Default password = roll_no (hashed)
    const password_hash = await bcrypt.hash(roll_no, 12);
console.log("Generated student:", { name, roll_no, email, department, year });
    // Create new student
    const newStudent = await Student.create({
      name,
      roll_no,
      email,
      department,
      year,
      password_hash, // store hashed password
      status: "active",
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
    const student = await Student.findById(req.params.id).populate(
      "classes_enrolled"
    );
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
        return next(
          new AppError(
            "Student with given student_id, roll_no, or email already exists",
            400
          )
        );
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
    const students = await Student.find({ department }).populate(
      "classes_enrolled"
    );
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
