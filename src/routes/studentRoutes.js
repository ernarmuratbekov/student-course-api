const express = require('express');
const studentController = require('../controllers/studentController');
const asyncHandler = require('../middlewares/asyncHandler');

const router = express.Router();

router.post('/students', asyncHandler(studentController.createStudent));
router.get('/students', asyncHandler(studentController.getStudents));
router.get('/students/:id/grades', asyncHandler(studentController.getStudentGrades));
router.get('/students/:id/gpa', asyncHandler(studentController.getStudentGpa));
router.get('/students/:id', asyncHandler(studentController.getStudentById));
router.put('/students/:id', asyncHandler(studentController.updateStudent));
router.delete('/students/:id', asyncHandler(studentController.deleteStudent));

module.exports = router;
