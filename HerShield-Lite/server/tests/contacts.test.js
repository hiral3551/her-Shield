const test = require('node:test');
const assert = require('node:assert/strict');
const Contact = require('../models/Contact');
const controller = require('../controllers/contactController');
const { makeRequest, makeResponse } = require('./helpers');

const validContact = { name: 'Alex', phone: '+91 9876543210', email: 'alex@example.com', relationship: 'Friend' };

test('contact schema rejects an invalid phone number', async () => {
  const contact = new Contact({ ...validContact, phone: 'abc' });
  await assert.rejects(contact.validate(), (error) => error.name === 'ValidationError' && Boolean(error.errors.phone));
});

test('contact schema rejects an invalid email', async () => {
  const contact = new Contact({ ...validContact, email: 'not-an-email' });
  await assert.rejects(contact.validate(), (error) => error.name === 'ValidationError' && Boolean(error.errors.email));
});

test('contact update rejects an empty request body', async () => {
  const res = makeResponse();
  await controller.update(makeRequest({ body: {}, params: { id: '507f1f77bcf86cd799439012' } }), res);
  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /at least one valid contact field/i);
});

test('contact update rejects a body containing only unsupported fields', async () => {
  const res = makeResponse();
  await controller.update(makeRequest({ body: { userId: 'attacker-controlled' }, params: { id: '507f1f77bcf86cd799439012' } }), res);
  assert.equal(res.statusCode, 400);
});

test('contact update scopes the database query to the signed-in user', async (t) => {
  const original = Contact.findOneAndUpdate;
  let capturedFilter;
  t.after(() => { Contact.findOneAndUpdate = original; });
  Contact.findOneAndUpdate = async (filter) => { capturedFilter = filter; return null; };
  const res = makeResponse();
  await controller.update(makeRequest({ body: { name: 'New name' }, params: { id: '507f1f77bcf86cd799439012' }, userId: '507f1f77bcf86cd799439013' }), res);
  assert.equal(res.statusCode, 404);
  assert.equal(capturedFilter.userId, '507f1f77bcf86cd799439013');
});
