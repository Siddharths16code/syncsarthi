const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const User = require('../models/User');
const Educator = require('../models/Educator');
const Student = require('../models/Student');

// GET all educators (public - for student search)
router.get('/', auth, async (req, res) => {
  try {
    const { search, mode, subject } = req.query;
    let query = {};
    if (mode) query.teachingMode = mode;
    
    const educators = await Educator.find(query)
      .populate('user', 'name email mobile profilePhoto username')
      .limit(50);

    let result = educators;
    if (search) {
      result = educators.filter(e =>
        e.user.name.toLowerCase().includes(search.toLowerCase()) ||
        (e.subjects && e.subjects.some(s => s.toLowerCase().includes(search.toLowerCase())))
      );
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET educator profile
router.get('/:id', auth, async (req, res) => {
  try {
    const educator = await Educator.findOne({ user: req.params.id })
      .populate('user', '-password')
      .populate('enrolledStudents', 'name email profilePhoto');
    if (!educator) return res.status(404).json({ message: 'Educator not found' });
    res.json(educator);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE educator profile
router.put('/profile', auth, authorize('educator'), upload.single('profilePhoto'), async (req, res) => {
  try {
    const { subjects, bio, fees, upiId, teachingMode, address, experienceYears } = req.body;
    const educator = await Educator.findOne({ user: req.user._id });
    
    if (subjects) educator.subjects = JSON.parse(subjects);
    if (bio) educator.bio = bio;
    if (fees) educator.fees = fees;
    if (upiId) educator.upiId = upiId;
    if (teachingMode) educator.teachingMode = teachingMode;
    if (address) educator.address = address;
    if (experienceYears) educator.experienceYears = experienceYears;
    
    await educator.save();

    if (req.file) {
      await User.findByIdAndUpdate(req.user._id, { profilePhoto: `/uploads/profiles/${req.file.filename}` });
    }

    res.json({ message: 'Profile updated', educator });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET enrolled students
router.get('/students/enrolled', auth, authorize('educator'), async (req, res) => {
  try {
    const educator = await Educator.findOne({ user: req.user._id })
      .populate({
        path: 'enrolledStudents',
        model: 'User',
        select: '-password',
        populate: { path: 'studentProfile', model: 'Student' }
      });

    const students = await Promise.all(
      educator.enrolledStudents.map(async (u) => {
        const profile = await Student.findOne({ user: u._id });
        return { ...u.toObject(), profile };
      })
    );
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST enroll student (student subscribes to educator)
router.post('/:educatorId/subscribe', auth, authorize('student'), async (req, res) => {
  try {
    const educator = await Educator.findOne({ user: req.params.educatorId });
    if (!educator) return res.status(404).json({ message: 'Educator not found' });

    if (!educator.enrolledStudents.includes(req.user._id)) {
      educator.enrolledStudents.push(req.user._id);
      await educator.save();
    }

    const student = await Student.findOne({ user: req.user._id });
    if (!student.joinedEducators.includes(req.params.educatorId)) {
      student.joinedEducators.push(req.params.educatorId);
      await student.save();
    }

    res.json({ message: 'Subscribed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
