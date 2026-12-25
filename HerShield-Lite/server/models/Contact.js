const { Schema, model } = require('mongoose');
module.exports = model('Contact', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true, match: [/^\+?[0-9 ()-]{7,18}$/, 'Enter a valid phone number'] },
  email: { type: String, required: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'] },
  relationship: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
}));
