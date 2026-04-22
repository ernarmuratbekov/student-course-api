const express = require('express');
const enrollmentController = require('../controllers/enrollmentController');
const asyncHandler = require('../middlewares/asyncHandler');

const router = express.Router();

router.post('/enrollments', asyncHandler(enrollmentController.createEnrollment));
router.get('/enrollments', asyncHandler(enrollmentController.getEnrollments));
router.get('/enrollments/:id', asyncHandler(enrollmentController.getEnrollmentById));
router.put('/enrollments/:id', asyncHandler(enrollmentController.updateEnrollment));
router.delete('/enrollments/:id', asyncHandler(enrollmentController.deleteEnrollment));

module.exports = router;
