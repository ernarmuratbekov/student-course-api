const express = require('express');
const courseController = require('../controllers/courseController');
const asyncHandler = require('../middlewares/asyncHandler');

const router = express.Router();

router.post('/courses', asyncHandler(courseController.createCourse));
router.get('/courses', asyncHandler(courseController.getCourses));
router.get('/courses/:id', asyncHandler(courseController.getCourseById));
router.put('/courses/:id', asyncHandler(courseController.updateCourse));
router.delete('/courses/:id', asyncHandler(courseController.deleteCourse));

module.exports = router;
