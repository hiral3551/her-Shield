const nodemailer = require('nodemailer');

module.exports = (contacts, text) => {
  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    connectionTimeout: 10000,
  });
  return Promise.all(contacts.map(async ({ name, email }) => {
    try {
      await transport.sendMail({ from: process.env.EMAIL_USER, to: email, subject: 'SOS alert from HerShield Lite', text });
      return { name, sent: true };
    } catch (err) {
      console.error('Email failed:', err.message);
      return { name, sent: false };
    }
  }));
};