const router = require('express').Router();
const Experience = require('../models/Experience');
const factory = require('../controllers/factory');
const { verifyAdmin } = require('../middleware/auth');

router.get('/', factory.getAll(Experience));
router.post('/', verifyAdmin, factory.create(Experience));
router.put('/:id', verifyAdmin, factory.update(Experience));
router.delete('/:id', verifyAdmin, factory.deleteOne(Experience));

module.exports = router;
