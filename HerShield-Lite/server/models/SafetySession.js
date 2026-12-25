const { Schema, model } = require('mongoose');
const schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  duration: { type: Number, enum: [5, 10, 15], required: true },
  status: { type: String, enum: ['active', 'completed', 'missed'], default: 'active' },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date, default: null },
});
// The database allows only one active session per user
schema.index({ userId: 1 }, { unique: true, partialFilterExpression: { status: 'active' } });
schema.methods.endsAt = function () { return this.startedAt.getTime() + this.duration * 60000; };
schema.statics.expireOld = async function (userId) {
  const active = await this.findOne({ userId, status: 'active' });
  if (active && Date.now() >= active.endsAt()) {
    await this.updateOne(
      { _id: active._id, userId, status: 'active' },
      { $set: { status: 'missed', completedAt: new Date() } }
    );
  }
};
module.exports = model('SafetySession', schema);
