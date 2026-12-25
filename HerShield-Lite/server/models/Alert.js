const { Schema, model } = require('mongoose');
module.exports = model('Alert', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  latitude: { type: Number, min: -90, max: 90, default: null },
  longitude: { type: Number, min: -180, max: 180, default: null },
  status: { type: String, enum: ['recorded'], default: 'recorded' },
  createdAt: { type: Date, default: Date.now },
}));
