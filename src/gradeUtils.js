function toNumberOrNull(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
}

function validateGrade(value) {
  return value === null || (typeof value === 'number' && value >= 0 && value <= 100);
}

function calculateFinalGrade(enrollment) {
  const a1 = toNumberOrNull(enrollment.assignment1) || 0;
  const a2 = toNumberOrNull(enrollment.assignment2) || 0;
  const mid = toNumberOrNull(enrollment.midterm_exam) || 0;
  const finalExam = toNumberOrNull(enrollment.final_exam) || 0;
  const project = toNumberOrNull(enrollment.final_project) || 0;

  return Number((a1 * 0.15 + a2 * 0.15 + mid * 0.3 + finalExam * 0.3 + project * 0.1).toFixed(2));
}

function percentageToGpa(percentage) {
  const clamped = Math.max(0, Math.min(100, percentage));
  return Number((clamped / 25).toFixed(2));
}

module.exports = {
  toNumberOrNull,
  validateGrade,
  calculateFinalGrade,
  percentageToGpa
};
