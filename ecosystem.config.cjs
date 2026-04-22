module.exports = {
  apps: [
    {
      name: 'student-course-api-3000',
      script: './src/server.js',
      env: {
        PORT: 3000
      }
    },
    {
      name: 'student-course-api-4000',
      script: './src/server.js',
      env: {
        PORT: 4000
      }
    }
  ]
};
