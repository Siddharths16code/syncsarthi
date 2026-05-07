const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['announcement', 'reminder', 'fee', 'general'], default: 'general' },
  readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  scheduledFor: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
