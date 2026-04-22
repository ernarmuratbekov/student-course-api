const courseService = require('../services/courseService');

async function createCourse(req, res) {
  const course = await courseService.createCourse(req.body);
  res.status(201).json(course);
}

async function getCourses(req, res) {
  const courses = await courseService.getCourses();
  res.json(courses);
}

async function getCourseById(req, res) {
  const course = await courseService.getCourseById(req.params.id);
  res.json(course);
}

async function updateCourse(req, res) {
  const course = await courseService.updateCourse(req.params.id, req.body);
  res.json(course);
}

async function deleteCourse(req, res) {
  await courseService.deleteCourse(req.params.id);
  res.status(204).send();
}

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};
