const express = require('express');
const healthController = require('../controllers/healthController');
const asyncHandler = require('../middlewares/asyncHandler');

const router = express.Router();

router.get('/health', asyncHandler(healthController.getHealth));

module.exports = router;
