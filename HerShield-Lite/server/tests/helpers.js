const makeResponse = () => ({
  statusCode: 200,
  body: undefined,
  status(code) { this.statusCode = code; return this; },
  json(body) { this.body = body; return this; },
});

const makeRequest = ({ body = {}, params = {}, userId = '507f1f77bcf86cd799439011' } = {}) => ({
  body, params, userId,
});

module.exports = { makeRequest, makeResponse };
