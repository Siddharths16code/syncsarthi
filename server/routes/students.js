const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const Student = require('../models/Student');
const User = require('../models/User');

// GET student profile
router.get('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.params.id })
      .populate('user', '-password')
      .populate('joinedEducators', 'name email profilePhoto');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE student profile
router.put('/profile', auth, authorize('student'), upload.single('profilePhoto'), async (req, res) => {
  try {
    const { bio, certifications, currentClass, schoolName, address } = req.body;
    const student = await Student.findOne({ user: req.user._id });
    
    if (bio !== undefined) student.bio = bio;
    if (certifications) student.certifications = JSON.parse(certifications);
    if (currentClass) student.currentClass = currentClass;
    if (schoolName) student.schoolName = schoolName;
    if (address) student.address = address;
    await student.save();

    if (req.file) {
      await User.findByIdAndUpdate(req.user._id, { profilePhoto: `/uploads/profiles/${req.file.filename}` });
    }

    res.json({ message: 'Profile updated', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Todo list management
router.post('/todo', auth, authorize('student'), async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    student.todoList.push({ task: req.body.task });
    await student.save();
    res.json(student.todoList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/todo/:todoId', auth, authorize('student'), async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    const todo = student.todoList.id(req.params.todoId);
    if (todo) { todo.done = req.body.done; await student.save(); }
    res.json(student.todoList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/todo/:todoId', auth, authorize('student'), async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    student.todoList.pull(req.params.todoId);
    await student.save();
    res.json(student.todoList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
