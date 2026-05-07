const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const Content = require('../models/Content');
const Educator = require('../models/Educator');

// POST upload content (educator)
router.post('/', auth, authorize('educator'), upload.single('file'), async (req, res) => {
  try {
    const { title, description, type, dueDate, maxMarks } = req.body;
    
    const content = new Content({
      educator: req.user._id,
      title,
      description,
      type,
      dueDate,
      maxMarks,
      fileUrl: req.file ? `/uploads/content/${req.file.filename}` : null,
      fileName: req.file?.originalname
    });
    await content.save();
    res.status(201).json({ message: 'Content uploaded', content });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET content for student (from all joined educators)
router.get('/student', auth, authorize('student'), async (req, res) => {
  try {
    const { type } = req.query;
    const Student = require('../models/Student');
    const student = await Student.findOne({ user: req.user._id });
    
    let query = { educator: { $in: student.joinedEducators } };
    if (type) query.type = type;

    const content = await Content.find(query)
      .populate('educator', 'name profilePhoto')
      .sort('-createdAt');
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET content for educator (their uploads)
router.get('/educator', auth, authorize('educator'), async (req, res) => {
  try {
    const { type } = req.query;
    let query = { educator: req.user._id };
    if (type) query.type = type;

    const content = await Content.find(query).sort('-createdAt');
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST submit assignment (student)
router.post('/:contentId/submit', auth, authorize('student'), upload.single('file'), async (req, res) => {
  try {
    const content = await Content.findById(req.params.contentId);
    if (!content) return res.status(404).json({ message: 'Content not found' });

    const existingSubmission = content.submissions.find(s => s.student.toString() === req.user._id.toString());
    if (existingSubmission) return res.status(400).json({ message: 'Already submitted' });

    content.submissions.push({
      student: req.user._id,
      fileUrl: req.file ? `/uploads/submissions/${req.file.filename}` : null,
      fileName: req.file?.originalname
    });
    await content.save();
    res.json({ message: 'Assignment submitted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT grade submission (educator)
router.put('/:contentId/grade/:studentId', auth, authorize('educator'), async (req, res) => {
  try {
    const content = await Content.findById(req.params.contentId);
    const submission = content.submissions.find(s => s.student.toString() === req.params.studentId);
    if (!submission) return res.status(404).json({ message: 'Submission not found' });

    submission.marks = req.body.marks;
    submission.feedback = req.body.feedback;
    await content.save();
    res.json({ message: 'Graded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
