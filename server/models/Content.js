const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  educator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['note', 'assignment', 'test', 'lecture', 'submission'], required: true },
  fileUrl: { type: String },
  fileName: { type: String },
  targetStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // empty = all enrolled
  dueDate: { type: Date },
  maxMarks: { type: Number },
  submissions: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    fileUrl: { type: String },
    fileName: { type: String },
    submittedAt: { type: Date, default: Date.now },
    marks: { type: Number },
    feedback: { type: String }
  }],
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Content', contentSchema);
