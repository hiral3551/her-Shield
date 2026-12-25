const Contact = require('../models/Contact');
// Copy only allowed fields, so a request can never set userId
const pick = ({ name, phone, email, relationship } = {}) => ({ name, phone, email, relationship });
const notFound = (res) => res.status(404).json({ message: 'Contact not found' });

exports.list = async (req, res) => res.json(await Contact.find({ userId: req.userId }).sort('-createdAt'));
exports.create = async (req, res) => res.status(201).json(await Contact.create({ ...pick(req.body), userId: req.userId }));
exports.update = async (req, res) => {
  const updates = pick(req.body);
  if (!Object.values(updates).some((value) => typeof value === 'string' && value.trim() !== '')) {
    return res.status(400).json({ message: 'Provide at least one valid contact field to update' });
  }
  const contact = await Contact.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, updates, { new: true, runValidators: true });
  contact ? res.json(contact) : notFound(res);
};
exports.remove = async (req, res) => {
  const contact = await Contact.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  contact ? res.json({ message: 'Deleted' }) : notFound(res);
};
