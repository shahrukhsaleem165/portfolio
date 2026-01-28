const router = require('express').Router();
const Project = require('../models/Project');
const factory = require('../controllers/factory');
const { verifyAdmin } = require('../middleware/auth');

router.get('/', factory.getAll(Project));
router.post('/', verifyAdmin, factory.create(Project));
router.put('/:id', verifyAdmin, factory.update(Project));
router.delete('/:id', verifyAdmin, factory.deleteOne(Project));

module.exports = router;
