const studentService = require('../services/studentService');

async function createStudent(req, res) {
  const student = await studentService.createStudent(req.body);
  res.status(201).json(student);
}

async function getStudents(req, res) {
  const students = await studentService.getStudents();
  res.json(students);
}

async function getStudentById(req, res) {
  const student = await studentService.getStudentById(req.params.id);
  res.json(student);
}

async function updateStudent(req, res) {
  const student = await studentService.updateStudent(req.params.id, req.body);
  res.json(student);
}

async function deleteStudent(req, res) {
  await studentService.deleteStudent(req.params.id);
  res.status(204).send();
}

async function getStudentGrades(req, res) {
  const grades = await studentService.getStudentGrades(req.params.id);
  res.json(grades);
}

async function getStudentGpa(req, res) {
  const gpa = await studentService.getStudentGpa(req.params.id);
  res.json(gpa);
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
