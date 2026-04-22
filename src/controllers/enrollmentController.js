const enrollmentService = require('../services/enrollmentService');

async function createEnrollment(req, res) {
  const enrollment = await enrollmentService.createEnrollment(req.body);
  res.status(201).json(enrollment);
}

async function getEnrollments(req, res) {
  const enrollments = await enrollmentService.getEnrollments();
  res.json(enrollments);
}

async function getEnrollmentById(req, res) {
  const enrollment = await enrollmentService.getEnrollmentById(req.params.id);
  res.json(enrollment);
}

async function updateEnrollment(req, res) {
  const enrollment = await enrollmentService.updateEnrollment(req.params.id, req.body);
  res.json(enrollment);
}

async function deleteEnrollment(req, res) {
  await enrollmentService.deleteEnrollment(req.params.id);
  res.status(204).send();
}

module.exports = {
  createEnrollment,
  getEnrollments,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment
};
