const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fatherName: { type: String },
  motherName: { type: String },
  currentClass: { type: String },
  lastClassMarks: { type: Number },
  address: { type: String },
  schoolName: { type: String },
  bio: { type: String, default: '' },
  certifications: [{ title: String, issuer: String, year: Number }],
  posts: [{ content: String, date: { type: Date, default: Date.now } }],
  joinedEducators: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  todoList: [{
    task: String,
    done: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
