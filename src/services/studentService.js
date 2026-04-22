const AppError = require('../errors/AppError');
const studentRepository = require('../repositories/studentRepository');
const enrollmentRepository = require('../repositories/enrollmentRepository');
const { calculateFinalGrade, percentageToGpa } = require('../gradeUtils');
const { isEmail, validateRequiredStrings } = require('../utils/validators');

async function createStudent(payload) {
  const { name, email } = payload;

  if (!validateRequiredStrings([name, email]) || !isEmail(email)) {
    throw new AppError(400, 'Valid name and email are required');
  }

  try {
    return await studentRepository.createStudent(name.trim(), email.trim().toLowerCase());
  } catch (error) {
    if (error.code === '23505') {
      throw new AppError(409, 'Email already exists');
    }
    throw error;
  }
}

async function getStudents() {
  return studentRepository.getAllStudents();
}

async function getStudentById(id) {
  const student = await studentRepository.getStudentById(id);
  if (!student) {
    throw new AppError(404, 'Student not found');
  }
  return student;
}

async function updateStudent(id, payload) {
  const { name, email } = payload;

  if (!validateRequiredStrings([name, email]) || !isEmail(email)) {
    throw new AppError(400, 'Valid name and email are required');
  }

  try {
    const student = await studentRepository.updateStudent(id, name.trim(), email.trim().toLowerCase());
    if (!student) {
      throw new AppError(404, 'Student not found');
    }
    return student;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    if (error.code === '23505') {
      throw new AppError(409, 'Email already exists');
    }
    throw error;
  }
}

async function deleteStudent(id) {
  const deleted = await studentRepository.deleteStudent(id);
  if (!deleted) {
    throw new AppError(404, 'Student not found');
  }
}

async function getStudentGrades(id) {
  const rows = await enrollmentRepository.getStudentGradesWithCourse(id);
  return rows.map((row) => ({
    enrollment_id: row.id,
    course_id: row.course_id,
    course_name: row.course_name,
    assignment1: row.assignment1,
    assignment2: row.assignment2,
    midterm_exam: row.midterm_exam,
    final_exam: row.final_exam,
    final_project: row.final_project,
    final_grade: calculateFinalGrade(row)
  }));
}

async function getStudentGpa(id) {
  const enrollments = await enrollmentRepository.getStudentEnrollments(id);

  if (enrollments.length === 0) {
    return {
      student_id: Number(id),
      enrollments: 0,
      average_percentage: 0,
      gpa_4_scale: 0
    };
  }

  const finalGrades = enrollments.map(calculateFinalGrade);
  const avg = finalGrades.reduce((sum, v) => sum + v, 0) / finalGrades.length;

  return {
    student_id: Number(id),
    enrollments: enrollments.length,
    average_percentage: Number(avg.toFixed(2)),
    gpa_4_scale: percentageToGpa(avg)
  };
}

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStudentGrades,
  getStudentGpa
};
