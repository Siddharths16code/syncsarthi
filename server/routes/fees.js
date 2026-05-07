const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Fee = require('../models/Fee');

// GET fees for student
router.get('/student', auth, authorize('student'), async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.user._id })
      .populate('educator', 'name profilePhoto')
      .sort('-createdAt');
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET fees for educator
router.get('/educator', auth, authorize('educator'), async (req, res) => {
  try {
    const fees = await Fee.find({ educator: req.user._id })
      .populate('student', 'name email profilePhoto')
      .sort('-createdAt');
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create fee record (educator)
router.post('/', auth, authorize('educator'), async (req, res) => {
  try {
    const { studentId, amount, month } = req.body;
    const fee = new Fee({ student: studentId, educator: req.user._id, amount, month });
    await fee.save();
    res.status(201).json({ message: 'Fee created', fee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT mark fee as paid
router.put('/:id/pay', auth, async (req, res) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, {
      status: 'paid',
      paidAt: new Date(),
      transactionId: req.body.transactionId
    }, { new: true });
    res.json({ message: 'Payment recorded', fee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
