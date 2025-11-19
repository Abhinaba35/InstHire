const { verifyToken } = require('../utils/token');
const { findByEmail, serializeUser } = require('../data/users');

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  try {
    const decoded = verifyToken(token);
    const user = await findByEmail(decoded.email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    req.user = serializeUser(user);
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = authenticate;

