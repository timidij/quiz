// models/EngineQ.js  (ES-module style)
import mongoose from 'mongoose';

const engineQSchema = new mongoose.Schema(
  {
    competency: String,
    correct_answer: String,
    incorrect_answers: [String],
    question: String,
    category: String,
    type: { type: String, default: 'multiple' }
  },
  { timestamps: true }
);

export default mongoose.model('EngineQ', engineQSchema);