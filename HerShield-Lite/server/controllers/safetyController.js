const Session = require('../models/SafetySession');
const view = (s) => s && { ...s.toObject(), remainingMs: Math.max(0, s.endsAt() - Date.now()) };

exports.start = async (req, res) => {
  const duration = Number(req.body?.duration);
  await Session.expireOld(req.userId);
  if (await Session.exists({ userId: req.userId, status: 'active' })) return res.status(409).json({ message: 'A check-in is already running' });
  res.status(201).json(view(await Session.create({ userId: req.userId, duration })));
};
exports.list = async (req, res) => {
  await Session.expireOld(req.userId);
  res.json(await Session.find({ userId: req.userId }).sort('-startedAt'));
};
exports.active = async (req, res) => {
  await Session.expireOld(req.userId);
  res.json({ session: view(await Session.findOne({ userId: req.userId, status: 'active' })) });
};
const finish = (status) => async (req, res) => {
  await Session.expireOld(req.userId);
  const session = await Session.findOne({ _id: req.params.id, userId: req.userId });
  if (!session) return res.status(404).json({ message: 'Session not found' });
  if (session.status === status) return res.json(session);
  if (session.status !== 'active') return res.status(400).json({ message: `Session is ${session.status}` });
  if (status === 'missed' && Date.now() < session.endsAt()) {
    return res.status(400).json({ message: 'Session has not expired' });
  }
  session.set({ status, completedAt: new Date() });
  res.json(await session.save());
};
exports.complete = finish('completed');
exports.missed = finish('missed');
