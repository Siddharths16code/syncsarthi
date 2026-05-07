const mongoose = require('mongoose');

const educatorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  address: { type: String },
  teachingMode: { type: String, enum: ['Online', 'Offline', 'Both'], default: 'Both' },
  organizationType: { type: String, enum: ['Organization', 'Individual'], default: 'Individual' },
  organizationName: { type: String },
  experienceLevel: { type: String, enum: ['Fresher', 'Experienced'], default: 'Fresher' },
  experienceYears: { type: Number, default: 0 },
  subjects: [{ type: String }],
  bio: { type: String, default: '' },
  fees: { type: Number, default: 0 },
  upiId: { type: String },
  rating: { type: Number, default: 0 },
  totalRatings: { type: Number, default: 0 },
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

module.exports = mongoose.model('Educator', educatorSchema);
