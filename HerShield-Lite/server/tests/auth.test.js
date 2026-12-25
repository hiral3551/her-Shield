const test = require('node:test');
const assert = require('node:assert/strict');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const controller = require('../controllers/authController');
const { makeRequest, makeResponse } = require('./helpers');

process.env.JWT_SECRET = 'automated-test-secret-do-not-use-in-production';

test('registration rejects missing fields', async () => {
  const res = makeResponse();
  await controller.register(makeRequest({ body: { name: 'Test' } }), res);
  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /required/i);
});

test('registration rejects passwords shorter than eight characters', async () => {
  const res = makeResponse();
  await controller.register(makeRequest({ body: { name: 'Test', email: 'test@example.com', password: 'short7' } }), res);
  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /8 to 72/);
});

test('registration hashes the password and returns a valid JWT', async (t) => {
  const originalExists = User.exists;
  const originalCreate = User.create;
  t.after(() => { User.exists = originalExists; User.create = originalCreate; });
  User.exists = async () => null;
  let createdUser;
  User.create = async (data) => { createdUser = { ...data, _id: '507f1f77bcf86cd799439012' }; return createdUser; };

  const res = makeResponse();
  await controller.register(makeRequest({ body: { name: 'Test User', email: 'test@example.com', password: 'password123' } }), res);
  assert.equal(res.statusCode, 201);
  assert.notEqual(res.body.token, undefined);
  assert.equal(await bcrypt.compare('password123', createdUser.password), true);
  assert.equal(jwt.verify(res.body.token, process.env.JWT_SECRET).id, '507f1f77bcf86cd799439012');
  assert.equal(res.body.user.email, 'test@example.com');
  assert.equal(Object.hasOwn(res.body.user, 'password'), false);
});

test('registration rejects an already registered email', async (t) => {
  const originalExists = User.exists;
  t.after(() => { User.exists = originalExists; });
  User.exists = async () => ({ _id: 'existing' });
  const res = makeResponse();
  await controller.register(makeRequest({ body: { name: 'Test', email: 'TEST@example.com', password: 'password123' } }), res);
  assert.equal(res.statusCode, 409);
});

test('login rejects missing credentials', async () => {
  const res = makeResponse();
  await controller.login(makeRequest({ body: { email: 'test@example.com' } }), res);
  assert.equal(res.statusCode, 400);
});

test('login rejects an incorrect password', async (t) => {
  const originalFindOne = User.findOne;
  const hash = await bcrypt.hash('correct-password', 4);
  t.after(() => { User.findOne = originalFindOne; });
  User.findOne = () => ({ select: async () => ({ _id: '507f1f77bcf86cd799439012', name: 'Test User', email: 'test@example.com', password: hash }) });
  const res = makeResponse();
  await controller.login(makeRequest({ body: { email: 'test@example.com', password: 'incorrect-password' } }), res);
  assert.equal(res.statusCode, 401);
  assert.match(res.body.message, /wrong email or password/i);
});

test('login returns a token for valid credentials', async (t) => {
  const originalFindOne = User.findOne;
  const hash = await bcrypt.hash('correct-password', 4);
  t.after(() => { User.findOne = originalFindOne; });
  User.findOne = () => ({ select: async () => ({ _id: '507f1f77bcf86cd799439012', name: 'Test User', email: 'test@example.com', password: hash }) });
  const res = makeResponse();
  await controller.login(makeRequest({ body: { email: 'test@example.com', password: 'correct-password' } }), res);
  assert.equal(res.statusCode, 200);
  assert.equal(jwt.verify(res.body.token, process.env.JWT_SECRET).id, '507f1f77bcf86cd799439012');
});
