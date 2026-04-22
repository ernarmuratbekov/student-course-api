const AppError = require('../errors/AppError');
const enrollmentRepository = require('../repositories/enrollmentRepository');
const { toNumberOrNull, validateGrade, calculateFinalGrade } = require('../gradeUtils');

function mapEnrollmentRow(row) {
  return {
    ...row,
    final_grade: calculateFinalGrade(row)
  };
}

function parseGrades(payload) {
  return {
    assignment1: toNumberOrNull(payload.assignment1),
    assignment2: toNumberOrNull(payload.assignment2),
    midtermExam: toNumberOrNull(payload.midterm_exam),
    finalExam: toNumberOrNull(payload.final_exam),
    finalProject: toNumberOrNull(payload.final_project)
  };
}

async function createEnrollment(payload) {
  const { student_id: studentId, course_id: courseId } = payload;

  if (!studentId || !courseId) {
    throw new AppError(400, 'student_id and course_id are required');
  }

  const grades = parseGrades(payload);
  if (!Object.values(grades).every(validateGrade)) {
    throw new AppError(400, 'All grades must be between 0 and 100');
  }

  try {
    const created = await enrollmentRepository.createEnrollment({
      studentId,
      courseId,
      assignment1: grades.assignment1,
      assignment2: grades.assignment2,
      midtermExam: grades.midtermExam,
      finalExam: grades.finalExam,
      finalProject: grades.finalProject
    });

    return mapEnrollmentRow(created);
  } catch (error) {
    if (error.code === '23503') {
      throw new AppError(400, 'Invalid student_id or course_id');
    }
    if (error.code === '23505') {
      throw new AppError(409, 'Student is already enrolled in this course');
    }
    throw error;
  }
}

async function getEnrollments() {
  const rows = await enrollmentRepository.getAllEnrollments();
  return rows.map(mapEnrollmentRow);
}

async function getEnrollmentById(id) {
  const enrollment = await enrollmentRepository.getEnrollmentById(id);
  if (!enrollment) {
    throw new AppError(404, 'Enrollment not found');
  }
  return mapEnrollmentRow(enrollment);
}

async function updateEnrollment(id, payload) {
  const grades = parseGrades(payload);

  if (!Object.values(grades).every(validateGrade)) {
    throw new AppError(400, 'All grades must be between 0 and 100');
  }

  const updated = await enrollmentRepository.updateEnrollmentGrades(id, grades);
  if (!updated) {
    throw new AppError(404, 'Enrollment not found');
  }

  return mapEnrollmentRow(updated);
}

async function deleteEnrollment(id) {
  const deleted = await enrollmentRepository.deleteEnrollment(id);
  if (!deleted) {
    throw new AppError(404, 'Enrollment not found');
  }
}

module.exports = {
  createEnrollment,
  getEnrollments,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment
};
