const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Parent = require('../models/Parent');
const User = require('../models/User');
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');

// Link child account
router.post('/link-child', auth, authorize('parent'), async (req, res) => {
  try {
    const { childUsername } = req.body;
    const child = await User.findOne({ username: childUsername, role: 'student' });
    if (!child) return res.status(404).json({ message: 'Student not found' });

    await Parent.findOneAndUpdate({ user: req.user._id }, { linkedStudent: child._id });
    res.json({ message: 'Child linked successfully', child: { name: child.name, id: child._id } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET child's data
router.get('/child', auth, authorize('parent'), async (req, res) => {
  try {
    const parent = await Parent.findOne({ user: req.user._id }).populate('linkedStudent', '-password');
    if (!parent?.linkedStudent) return res.status(404).json({ message: 'No child linked' });
    
    const student = await Student.findOne({ user: parent.linkedStudent._id })
      .populate('joinedEducators', 'name email profilePhoto');

    res.json({ child: parent.linkedStudent, profile: student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET child's attendance
router.get('/child/attendance', auth, authorize('parent'), async (req, res) => {
  try {
    const parent = await Parent.findOne({ user: req.user._id });
    if (!parent?.linkedStudent) return res.status(404).json({ message: 'No child linked' });

    const attendance = await Attendance.find({ student: parent.linkedStudent })
      .populate('educator', 'name profilePhoto')
      .sort('-date')
      .limit(30);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
