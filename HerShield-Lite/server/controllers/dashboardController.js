const User = require('../models/User');
const Contact = require('../models/Contact');
const Alert = require('../models/Alert');
const Session = require('../models/SafetySession');

module.exports = async (req, res) => {
  const userId = req.userId;
  await Session.expireOld(userId);
  const [user, contacts, alertCount, alerts, sessions] = await Promise.all([
    User.findById(userId),
    Contact.countDocuments({ userId }),
    Alert.countDocuments({ userId }),
    Alert.find({ userId }).sort('-createdAt').limit(5),
    Session.find({ userId }).sort('-startedAt').limit(5),
  ]);
  const labels = { active: 'Check-in running', missed: 'Last check-in missed', completed: 'Last check-in completed' };
  const recent = [
    ...alerts.map((a) => ({ id: a._id, text: 'SOS alert recorded', at: a.createdAt })),
    ...sessions.map((s) => ({ id: s._id, text: `${s.duration}-minute check-in: ${s.status}`, at: s.startedAt })),
  ].sort((a, b) => b.at - a.at).slice(0, 5);
  res.json({ name: user?.name, contacts, alertCount, safetyStatus: labels[sessions[0]?.status] || 'No check-ins yet', recent });
};
