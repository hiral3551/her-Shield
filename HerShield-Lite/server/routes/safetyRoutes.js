const router = require('express').Router();
const c = require('../controllers/safetyController');
router.post('/start', c.start);
router.get('/', c.list);
router.get('/active', c.active);
router.put('/:id/complete', c.complete);
router.put('/:id/missed', c.missed);
module.exports = router;
