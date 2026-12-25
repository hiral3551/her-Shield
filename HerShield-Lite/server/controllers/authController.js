const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const reply = (res, user, code = 200) => res.status(code).json({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { id: user._id, name: user.name, email: user.email },
});
const isText = (value) => typeof value === 'string' && value.trim() !== '';

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (![name, email, password].every(isText)) return res.status(400).json({ message: 'All fields are required' });
  if (password.length < 8 || password.length > 72) return res.status(400).json({ message: 'Password must be 8 to 72 characters' });
  if (await User.exists({ email: email.trim().toLowerCase() })) return res.status(409).json({ message: 'Email is already registered' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  reply(res, user, 201);
};
exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (![email, password].every(isText)) return res.status(400).json({ message: 'Enter your email and password' });
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Wrong email or password' });
  reply(res, user);
};
exports.me = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Account not found' });
  res.json({ id: user._id, name: user.name, email: user.email });
};
