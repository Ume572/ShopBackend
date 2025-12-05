const jwt = require('jsonwebtoken');
const generateAccess = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '15m' });
const generateRefresh = (id) => jwt.sign({ id }, process.env.REFRESH_SECRET, { expiresIn: '30d' });
module.exports = { generateAccess, generateRefresh };
