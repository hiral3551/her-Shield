const test = require('node:test');
const assert = require('node:assert/strict');
const Session = require('../models/SafetySession');
const controller = require('../controllers/safetyController');
const { makeRequest, makeResponse } = require('./helpers');

test('safety session schema accepts only supported durations', async () => {
  const session = new Session({ userId: '507f1f77bcf86cd799439011', duration: 7 });
  await assert.rejects(session.validate(), (error) => error.name === 'ValidationError' && Boolean(error.errors.duration));
});

test('safety session end time is calculated from start time and duration', () => {
  const startedAt = new Date('2026-01-01T10:00:00.000Z');
  const session = new Session({ userId: '507f1f77bcf86cd799439011', duration: 10, startedAt });
  assert.equal(session.endsAt(), startedAt.getTime() + 10 * 60 * 1000);
});

test('starting a check-in rejects a duplicate active session', async (t) => {
  const originalExpire = Session.expireOld;
  const originalExists = Session.exists;
  t.after(() => { Session.expireOld = originalExpire; Session.exists = originalExists; });
  Session.expireOld = async () => {};
  Session.exists = async () => ({ _id: 'active-session' });
  const res = makeResponse();
  await controller.start(makeRequest({ body: { duration: 5 } }), res);
  assert.equal(res.statusCode, 409);
  assert.match(res.body.message, /already running/i);
});

test('starting a check-in creates a session and returns remaining time', async (t) => {
  const originalExpire = Session.expireOld;
  const originalExists = Session.exists;
  const originalCreate = Session.create;
  t.after(() => { Session.expireOld = originalExpire; Session.exists = originalExists; Session.create = originalCreate; });
  Session.expireOld = async () => {};
  Session.exists = async () => null;
  Session.create = async (data) => ({ ...data, toObject: () => ({ ...data }), endsAt: () => Date.now() + 300000 });
  const res = makeResponse();
  await controller.start(makeRequest({ body: { duration: 5 } }), res);
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.duration, 5);
  assert.ok(res.body.remainingMs > 0);
});

test('expiring an overdue session records its completion timestamp', async (t) => {
  const originalFindOne = Session.findOne;
  const originalUpdateOne = Session.updateOne;
  let update;
  t.after(() => { Session.findOne = originalFindOne; Session.updateOne = originalUpdateOne; });
  Session.findOne = async () => ({ _id: 'overdue-session', startedAt: new Date(Date.now() - 6 * 60000), duration: 5, endsAt() { return this.startedAt.getTime() + this.duration * 60000; } });
  Session.updateOne = async (filter, updateDoc) => { update = { filter, updateDoc }; return { modifiedCount: 1 }; };
  await Session.expireOld('507f1f77bcf86cd799439011');
  assert.equal(update.filter.status, 'active');
  assert.equal(update.updateDoc.$set.status, 'missed');
  assert.ok(update.updateDoc.$set.completedAt instanceof Date);
});
