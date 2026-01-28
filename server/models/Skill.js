const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  percentage: { type: Number, required: true },
  category: { type: String, enum: ['Design', 'Development'], required: true },
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
