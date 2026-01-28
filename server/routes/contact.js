const router = require('express').Router();
const { sendMessage, getAllMessages } = require('../controllers/contactController');
const { verifyAdmin } = require('../middleware/auth');

router.post('/', sendMessage);
router.get('/', verifyAdmin, getAllMessages);

module.exports = router;
