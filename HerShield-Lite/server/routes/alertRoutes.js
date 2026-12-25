const router = require('express').Router();
const c = require('../controllers/alertController');
router.route('/').get(c.list).post(c.create);
module.exports = router;
