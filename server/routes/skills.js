const router = require('express').Router();
const Skill = require('../models/Skill');
const factory = require('../controllers/factory');
const { verifyAdmin } = require('../middleware/auth');

router.get('/', factory.getAll(Skill));
router.post('/', verifyAdmin, factory.create(Skill));
router.put('/:id', verifyAdmin, factory.update(Skill));
router.delete('/:id', verifyAdmin, factory.deleteOne(Skill));

module.exports = router;
