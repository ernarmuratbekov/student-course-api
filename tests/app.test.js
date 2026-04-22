require('dotenv').config();
const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db/pool');
const initDb = require('../src/db/initDb');

async function clearTables() {
  await pool.query('DELETE FROM enrollment');
  await pool.query('DELETE FROM student');
  await pool.query('DELETE FROM course');
}

describe('Student and Course Management API', () => {
  beforeAll(async () => {
    await initDb();
  });

  beforeEach(async () => {
    await clearTables();
  });

  afterAll(async () => {
    await pool.end();
  });

  test('creates a student', async () => {
    const res = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual(expect.objectContaining({ name: 'Alice', email: 'alice@example.com' }));
  });

  test('rejects invalid student email', async () => {
    const res = await request(app).post('/students').send({ name: 'Alice', email: 'aliceexample.com' });
    expect(res.status).toBe(400);
  });

  test('lists students', async () => {
    await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const res = await request(app).get('/students');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test('gets student by id', async () => {
    const created = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const res = await request(app).get(`/students/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(created.body.id);
  });

  test('updates student', async () => {
    const created = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const res = await request(app)
      .put(`/students/${created.body.id}`)
      .send({ name: 'Alice Updated', email: 'alice2@example.com' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice Updated');
  });

  test('deletes student', async () => {
    const created = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const del = await request(app).delete(`/students/${created.body.id}`);
    expect(del.status).toBe(204);
  });

  test('creates a course', async () => {
    const res = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });
    expect(res.status).toBe(201);
    expect(res.body.course_name).toBe('Databases');
  });

  test('rejects invalid credit hours', async () => {
    const res = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 0 });
    expect(res.status).toBe(400);
  });

  test('lists courses', async () => {
    await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });
    const res = await request(app).get('/courses');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test('updates course', async () => {
    const created = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    const res = await request(app)
      .put(`/courses/${created.body.id}`)
      .send({ course_name: 'Advanced DB', instructor: 'Prof. Lee', credit_hours: 4 });

    expect(res.status).toBe(200);
    expect(res.body.course_name).toBe('Advanced DB');
  });

  test('deletes course', async () => {
    const created = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    const del = await request(app).delete(`/courses/${created.body.id}`);
    expect(del.status).toBe(204);
  });

  test('creates enrollment and calculates final grade', async () => {
    const student = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const course = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    const enroll = await request(app).post('/enrollments').send({
      student_id: student.body.id,
      course_id: course.body.id,
      assignment1: 80,
      assignment2: 90,
      midterm_exam: 70,
      final_exam: 85,
      final_project: 100
    });

    expect(enroll.status).toBe(201);
    expect(enroll.body.final_grade).toBe(82);
  });

  test('rejects enrollment with invalid grade', async () => {
    const student = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const course = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    const enroll = await request(app).post('/enrollments').send({
      student_id: student.body.id,
      course_id: course.body.id,
      assignment1: 120
    });

    expect(enroll.status).toBe(400);
  });

  test('updates enrollment grades', async () => {
    const student = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const course = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    const enroll = await request(app).post('/enrollments').send({
      student_id: student.body.id,
      course_id: course.body.id,
      assignment1: 70
    });

    const updated = await request(app).put(`/enrollments/${enroll.body.id}`).send({
      assignment2: 80,
      midterm_exam: 90,
      final_exam: 85,
      final_project: 95
    });

    expect(updated.status).toBe(200);
    expect(updated.body.final_grade).toBe(84.5);
  });

  test('retrieves student grades list', async () => {
    const student = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const course = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    await request(app).post('/enrollments').send({
      student_id: student.body.id,
      course_id: course.body.id,
      assignment1: 80,
      assignment2: 80,
      midterm_exam: 80,
      final_exam: 80,
      final_project: 80
    });

    const res = await request(app).get(`/students/${student.body.id}/grades`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].final_grade).toBe(80);
  });

  test('retrieves student GPA', async () => {
    const student = await request(app).post('/students').send({ name: 'Alice', email: 'alice@example.com' });
    const course = await request(app)
      .post('/courses')
      .send({ course_name: 'Databases', instructor: 'Prof. Kim', credit_hours: 3 });

    await request(app).post('/enrollments').send({
      student_id: student.body.id,
      course_id: course.body.id,
      assignment1: 100,
      assignment2: 100,
      midterm_exam: 100,
      final_exam: 100,
      final_project: 100
    });

    const gpa = await request(app).get(`/students/${student.body.id}/gpa`);
    expect(gpa.status).toBe(200);
    expect(gpa.body.gpa_4_scale).toBe(4);
  });
});
