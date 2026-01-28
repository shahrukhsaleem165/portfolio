const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  feedback: { type: String, required: true },
  image: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', TestimonialSchema);
