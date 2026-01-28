const router = require('express').Router();
const Testimonial = require('../models/Testimonial');
const factory = require('../controllers/factory');
const { verifyAdmin } = require('../middleware/auth');

router.get('/', factory.getAll(Testimonial));
router.post('/', verifyAdmin, factory.create(Testimonial));
router.put('/:id', verifyAdmin, factory.update(Testimonial));
router.delete('/:id', verifyAdmin, factory.deleteOne(Testimonial));

module.exports = router;
