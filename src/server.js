require('dotenv').config();
const app = require('./app');
const initDb = require('./db/initDb');

const PORT = Number(process.env.PORT || 3000);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

start();
