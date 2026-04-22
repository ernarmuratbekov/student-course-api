const pool = require('../db/pool');

async function createEnrollment({
  studentId,
  courseId,
  assignment1,
  assignment2,
  midtermExam,
  finalExam,
  finalProject
}) {
  const result = await pool.query(
    `INSERT INTO enrollment(student_id, course_id, assignment1, assignment2, midterm_exam, final_exam, final_project)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [studentId, courseId, assignment1, assignment2, midtermExam, finalExam, finalProject]
  );

  return result.rows[0];
}

async function getAllEnrollments() {
  const result = await pool.query('SELECT * FROM enrollment ORDER BY id ASC');
  return result.rows;
}

async function getEnrollmentById(id) {
  const result = await pool.query('SELECT * FROM enrollment WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function updateEnrollmentGrades(id, { assignment1, assignment2, midtermExam, finalExam, finalProject }) {
  const result = await pool.query(
    `UPDATE enrollment
     SET assignment1 = COALESCE($1, assignment1),
         assignment2 = COALESCE($2, assignment2),
         midterm_exam = COALESCE($3, midterm_exam),
         final_exam = COALESCE($4, final_exam),
         final_project = COALESCE($5, final_project)
     WHERE id = $6
     RETURNING *`,
    [assignment1, assignment2, midtermExam, finalExam, finalProject, id]
  );

  return result.rows[0] || null;
}

async function deleteEnrollment(id) {
  const result = await pool.query('DELETE FROM enrollment WHERE id = $1 RETURNING *', [id]);
  return result.rows[0] || null;
}

async function getStudentEnrollments(studentId) {
  const result = await pool.query('SELECT * FROM enrollment WHERE student_id = $1', [studentId]);
  return result.rows;
}

async function getStudentGradesWithCourse(studentId) {
  const result = await pool.query(
    `SELECT e.*, c.course_name
     FROM enrollment e
     JOIN course c ON c.id = e.course_id
     WHERE e.student_id = $1
     ORDER BY e.id ASC`,
    [studentId]
  );
  return result.rows;
}

module.exports = {
  createEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  updateEnrollmentGrades,
  deleteEnrollment,
  getStudentEnrollments,
  getStudentGradesWithCourse
};
