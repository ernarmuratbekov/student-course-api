const pool = require('../db/pool');

async function createStudent(name, email) {
  const result = await pool.query(
    'INSERT INTO student(name, email) VALUES ($1, $2) RETURNING *',
    [name, email]
  );
  return result.rows[0];
}

async function getAllStudents() {
  const result = await pool.query('SELECT * FROM student ORDER BY id ASC');
  return result.rows;
}

async function getStudentById(id) {
  const result = await pool.query('SELECT * FROM student WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function updateStudent(id, name, email) {
  const result = await pool.query(
    'UPDATE student SET name = $1, email = $2 WHERE id = $3 RETURNING *',
    [name, email, id]
  );
  return result.rows[0] || null;
}

async function deleteStudent(id) {
  const result = await pool.query('DELETE FROM student WHERE id = $1 RETURNING *', [id]);
  return result.rows[0] || null;
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
