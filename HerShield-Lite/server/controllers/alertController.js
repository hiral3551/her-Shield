const Alert = require('../models/Alert');
const Contact = require('../models/Contact');
const User = require('../models/User');
const sendMail = require('../utils/mail');

exports.create = async (req, res) => {
  const { latitude = null, longitude = null } = req.body || {};
  if ((latitude === null) !== (longitude === null)) return res.status(400).json({ message: 'Send both coordinates or neither' });
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Account not found' });
  const alert = await Alert.create({ userId: req.userId, latitude, longitude });
  const contacts = await Contact.find({ userId: req.userId });
  const map = latitude === null ? 'Location unavailable.' : `Location: https://www.google.com/maps?q=${latitude},${longitude}`;
  const results = await sendMail(contacts, `SOS! ${user.name} needs help. Please call them. ${map}`);
  res.status(201).json({ ...alert.toObject(), results });
};

exports.list = async (req, res) => res.json(await Alert.find({ userId: req.userId }).sort('-createdAt'));