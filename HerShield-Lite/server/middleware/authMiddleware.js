const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
  } catch {
    return res.status(401).json({ message: 'Please log in again' });
  }

  try {
    const user = await User.exists({ _id: req.userId });
    if (!user) return res.status(401).json({ message: 'Account not found' });
    next();
  } catch (err) {
    if (err.name === 'CastError') return res.status(401).json({ message: 'Account not found' });
    next(err);
  }
};
