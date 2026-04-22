const AppError = require('../errors/AppError');
const courseRepository = require('../repositories/courseRepository');
const { validateRequiredStrings } = require('../utils/validators');

async function createCourse(payload) {
  const { course_name: courseName, instructor, credit_hours: creditHours } = payload;

  if (!validateRequiredStrings([courseName, instructor])) {
    throw new AppError(400, 'Course name and instructor are required');
  }

  const parsedHours = Number(creditHours);
  if (!Number.isInteger(parsedHours) || parsedHours <= 0) {
    throw new AppError(400, 'credit_hours must be a positive integer');
  }

  return courseRepository.createCourse(courseName.trim(), instructor.trim(), parsedHours);
}

async function getCourses() {
  return courseRepository.getAllCourses();
}

async function getCourseById(id) {
  const course = await courseRepository.getCourseById(id);
  if (!course) {
    throw new AppError(404, 'Course not found');
  }
  return course;
}

async function updateCourse(id, payload) {
  const { course_name: courseName, instructor, credit_hours: creditHours } = payload;

  if (!validateRequiredStrings([courseName, instructor])) {
    throw new AppError(400, 'Course name and instructor are required');
  }

  const parsedHours = Number(creditHours);
  if (!Number.isInteger(parsedHours) || parsedHours <= 0) {
    throw new AppError(400, 'credit_hours must be a positive integer');
  }

  const updated = await courseRepository.updateCourse(id, courseName.trim(), instructor.trim(), parsedHours);
  if (!updated) {
    throw new AppError(404, 'Course not found');
  }

  return updated;
}

async function deleteCourse(id) {
  const deleted = await courseRepository.deleteCourse(id);
  if (!deleted) {
    throw new AppError(404, 'Course not found');
  }
}

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};
