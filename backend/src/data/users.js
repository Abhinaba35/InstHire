const bcrypt = require('bcryptjs');
const User = require('../models/User');

const normalizeEmail = (email = '') => email.trim().toLowerCase();

const serializeUser = (user) => {
  if (!user) return null;
  const userObj = user.toObject ? user.toObject() : user;
  const { passwordHash, __v, _id, ...rest } = userObj;
  return { id: userObj._id?.toString() || userObj.id, ...rest };
};

const createUser = async ({ name, email, password, company, phone, role = 'msme-owner' }) => {
  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    name,
    email: normalizeEmail(email),
    company,
    phone,
    role,
    passwordHash,
  });
  return serializeUser(newUser);
};

const verifyUser = async (email, password) => {
  const user = await User.findOne({ email: normalizeEmail(email) });
  if (!user) return null;
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return null;
  return serializeUser(user);
};

const findByEmail = (email) => User.findOne({ email: normalizeEmail(email) });

module.exports = {
  createUser,
  verifyUser,
  findByEmail,
  serializeUser,
};

