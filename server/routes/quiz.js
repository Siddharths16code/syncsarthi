const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Quiz = require('../models/Quiz');

// POST create quiz (educator)
router.post('/', auth, authorize('educator'), async (req, res) => {
  try {
    const quiz = new Quiz({ ...req.body, educator: req.user._id });
    await quiz.save();
    res.status(201).json({ message: 'Quiz created', quiz });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET quizzes for student
router.get('/student', auth, authorize('student'), async (req, res) => {
  try {
    const Student = require('../models/Student');
    const student = await Student.findOne({ user: req.user._id });
    const quizzes = await Quiz.find({
      educator: { $in: student.joinedEducators },
      isActive: true
    }).populate('educator', 'name').select('-questions.correctAnswer');
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET quizzes for educator
router.get('/educator', auth, authorize('educator'), async (req, res) => {
  try {
    const quizzes = await Quiz.find({ educator: req.user._id }).sort('-createdAt');
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single quiz (for attempt)
router.get('/:id', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .select(req.user.role === 'student' ? '-questions.correctAnswer' : '');
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST submit quiz attempt (student)
router.post('/:id/submit', auth, authorize('student'), async (req, res) => {
  try {
    const { answers } = req.body;
    const quiz = await Quiz.findById(req.params.id);
    
    const existing = quiz.attempts.find(a => a.student.toString() === req.user._id.toString());
    if (existing) return res.status(400).json({ message: 'Already attempted' });

    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score += q.marks;
    });
    const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);

    quiz.attempts.push({ student: req.user._id, answers, score, totalMarks });
    await quiz.save();
    res.json({ message: 'Quiz submitted', score, totalMarks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
