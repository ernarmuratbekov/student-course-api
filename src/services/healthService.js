const pool = require('../db/pool');
const AppError = require('../errors/AppError');

async function checkHealth() {
  try {
    await pool.query('SELECT 1');
    return { status: 'ok' };
  } catch (error) {
    throw new AppError(500, 'Database unavailable');
  }
}

module.exports = {
  checkHealth
};
