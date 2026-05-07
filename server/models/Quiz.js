const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  educator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  subject: { type: String },
  description: { type: String },
  timeLimit: { type: Number, default: 30 }, // in minutes
  questions: [{
    question: { type: String, required: true },
    options: [{ type: String }],
    correctAnswer: { type: Number }, // index of correct option
    marks: { type: Number, default: 1 }
  }],
  attempts: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    score: { type: Number },
    totalMarks: { type: Number },
    submittedAt: { type: Date, default: Date.now },
    answers: [{ type: Number }]
  }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);
