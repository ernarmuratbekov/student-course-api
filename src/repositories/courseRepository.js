const pool = require('../db/pool');

async function createCourse(courseName, instructor, creditHours) {
  const result = await pool.query(
    'INSERT INTO course(course_name, instructor, credit_hours) VALUES ($1, $2, $3) RETURNING *',
    [courseName, instructor, creditHours]
  );
  return result.rows[0];
}

async function getAllCourses() {
  const result = await pool.query('SELECT * FROM course ORDER BY id ASC');
  return result.rows;
}

async function getCourseById(id) {
  const result = await pool.query('SELECT * FROM course WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function updateCourse(id, courseName, instructor, creditHours) {
  const result = await pool.query(
    'UPDATE course SET course_name = $1, instructor = $2, credit_hours = $3 WHERE id = $4 RETURNING *',
    [courseName, instructor, creditHours, id]
  );
  return result.rows[0] || null;
}

async function deleteCourse(id) {
  const result = await pool.query('DELETE FROM course WHERE id = $1 RETURNING *', [id]);
  return result.rows[0] || null;
}

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};
