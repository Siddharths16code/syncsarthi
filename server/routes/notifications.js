const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Notification = require('../models/Notification');

// POST send notification (educator)
router.post('/', auth, authorize('educator'), async (req, res) => {
  try {
    const { title, message, type, recipientIds } = req.body;
    const notification = new Notification({
      sender: req.user._id,
      recipients: recipientIds,
      title,
      message,
      type: type || 'announcement'
    });
    await notification.save();
    res.status(201).json({ message: 'Notification sent', notification });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET notifications for current user
router.get('/', auth, async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [{ recipients: req.user._id }, { recipients: { $size: 0 } }]
    })
      .populate('sender', 'name profilePhoto role')
      .sort('-createdAt')
      .limit(30);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT mark as read
router.put('/:id/read', auth, async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, {
      $addToSet: { readBy: req.user._id }
    });
    res.json({ message: 'Marked as read' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
