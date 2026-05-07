const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

// POST mark attendance (educator)
router.post('/', auth, authorize('educator'), async (req, res) => {
  try {
    const { records, date } = req.body; // records: [{studentId, status}]
    const attendanceDate = new Date(date);

    const ops = records.map(r => ({
      updateOne: {
        filter: { educator: req.user._id, student: r.studentId, date: attendanceDate },
        update: { $set: { status: r.status, subject: r.subject } },
        upsert: true
      }
    }));

    await Attendance.bulkWrite(ops);
    res.json({ message: 'Attendance marked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET attendance for educator
router.get('/educator', auth, authorize('educator'), async (req, res) => {
  try {
    const { month, studentId } = req.query;
    let query = { educator: req.user._id };
    if (studentId) query.student = studentId;
    if (month) {
      const [y, m] = month.split('-');
      query.date = {
        $gte: new Date(y, m - 1, 1),
        $lt: new Date(y, m, 1)
      };
    }
    const records = await Attendance.find(query)
      .populate('student', 'name email profilePhoto')
      .sort('date');
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET attendance for student
router.get('/student', auth, async (req, res) => {
  try {
    const studentId = req.user.role === 'student' ? req.user._id : req.query.studentId;
    const records = await Attendance.find({ student: studentId })
      .populate('educator', 'name profilePhoto')
      .sort('-date')
      .limit(60);
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET export attendance as CSV
router.get('/export', auth, authorize('educator'), async (req, res) => {
  try {
    const { month } = req.query;
    const [y, m] = month.split('-');
    
    const records = await Attendance.find({
      educator: req.user._id,
      date: { $gte: new Date(y, m - 1, 1), $lt: new Date(y, m, 1) }
    }).populate('student', 'name email');

    // Create CSV
    const rows = ['Student Name,Email,Date,Status'];
    records.forEach(r => {
      rows.push(`"${r.student.name}","${r.student.email}","${r.date.toDateString()}","${r.status}"`);
    });
    
    const csv = rows.join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=attendance-${month}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
