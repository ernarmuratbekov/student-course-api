const express = require('express');
const healthRoutes = require('./routes/healthRoutes');
const studentRoutes = require('./routes/studentRoutes');
const courseRoutes = require('./routes/courseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use(healthRoutes);
app.use(studentRoutes);
app.use(courseRoutes);
app.use(enrollmentRoutes);
app.use(errorHandler);

module.exports = app;
