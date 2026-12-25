const test = require('node:test');
const assert = require('node:assert/strict');
const Alert = require('../models/Alert');
const User = require('../models/User');
const Contact = require('../models/Contact');
const controller = require('../controllers/alertController');
const { makeRequest, makeResponse } = require('./helpers');

test('alert schema rejects coordinates outside valid latitude range', async () => {
  const alert = new Alert({ userId: '507f1f77bcf86cd799439011', latitude: 100, longitude: 10 });
  await assert.rejects(alert.validate(), (error) => error.name === 'ValidationError' && Boolean(error.errors.latitude));
});

test('SOS rejects a request containing only one coordinate', async () => {
  const res = makeResponse();
  await controller.create(makeRequest({ body: { latitude: 18.52 } }), res);
  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /both coordinates/i);
});

test('SOS refuses to create an alert if the account no longer exists', async (t) => {
  const original = User.findById;
  t.after(() => { User.findById = original; });
  User.findById = async () => null;
  const res = makeResponse();
  await controller.create(makeRequest({ body: {} }), res);
  assert.equal(res.statusCode, 401);
  assert.match(res.body.message, /account not found/i);
});
