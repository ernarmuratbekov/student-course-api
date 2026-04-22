function isEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateRequiredStrings(values) {
  return values.every((v) => typeof v === 'string' && v.trim().length > 0);
}

module.exports = {
  isEmail,
  validateRequiredStrings
};
