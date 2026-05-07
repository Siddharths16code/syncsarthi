require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Student = require('./models/Student');
const Educator = require('./models/Educator');
const Parent = require('./models/Parent');
const Attendance = require('./models/Attendance');
const Content = require('./models/Content');
const Quiz = require('./models/Quiz');
const Fee = require('./models/Fee');
const Notification = require('./models/Notification');

const connectDB = require('./config/db');

async function seed() {
  await connectDB();
  console.log('🌱 Seeding database...');

  // Clear existing data
  await Promise.all([
    User.deleteMany({}), Student.deleteMany({}), Educator.deleteMany({}),
    Parent.deleteMany({}), Attendance.deleteMany({}), Content.deleteMany({}),
    Quiz.deleteMany({}), Fee.deleteMany({}), Notification.deleteMany({})
  ]);

  // ── Create Users ──────────────────────────────────────────
  const hashedPass = await bcrypt.hash('pass123', 12);

  const educator1 = await User.create({
    username: 'teacher1', email: 'teacher1@syncsarthi.com', password: hashedPass,
    role: 'educator', name: 'Dr. Rajesh Sharma', mobile: '9876543210', isVerified: true
  });

  const educator2 = await User.create({
    username: 'teacher2', email: 'teacher2@syncsarthi.com', password: hashedPass,
    role: 'educator', name: 'Ms. Priya Gupta', mobile: '9876543211', isVerified: true
  });

  const student1 = await User.create({
    username: 'student1', email: 'student1@syncsarthi.com', password: hashedPass,
    role: 'student', name: 'Amit Kumar', mobile: '9898989898', isVerified: true
  });

  const student2 = await User.create({
    username: 'student2', email: 'student2@syncsarthi.com', password: hashedPass,
    role: 'student', name: 'Sneha Patel', mobile: '9797979797', isVerified: true
  });

  const parent1 = await User.create({
    username: 'parent1', email: 'parent1@syncsarthi.com', password: hashedPass,
    role: 'parent', name: 'Ramesh Kumar', mobile: '9898989800', isVerified: true
  });

  // ── Role profiles ─────────────────────────────────────────
  const educatorProfile1 = await Educator.create({
    user: educator1._id, address: 'Delhi, India',
    teachingMode: 'Both', organizationType: 'Individual',
    experienceLevel: 'Experienced', experienceYears: 8,
    subjects: ['Mathematics', 'Physics', 'Science'],
    bio: 'Passionate educator with 8 years of experience teaching Mathematics and Physics. IIT Delhi graduate.',
    fees: 2000, upiId: 'rajesh@upi',
    enrolledStudents: [student1._id, student2._id]
  });

  await Educator.create({
    user: educator2._id, address: 'Mumbai, India',
    teachingMode: 'Online', organizationType: 'Organization',
    organizationName: 'BrightMinds Academy',
    experienceLevel: 'Experienced', experienceYears: 5,
    subjects: ['English', 'History', 'Political Science'],
    bio: 'Online educator specializing in Humanities and Language. Making learning engaging and interactive.',
    fees: 1500, upiId: 'priya@upi',
    enrolledStudents: [student1._id]
  });

  await Student.create({
    user: student1._id, fatherName: 'Ramesh Kumar', motherName: 'Sunita Kumar',
    currentClass: 'Class 12 (Science)', lastClassMarks: 87.5,
    address: 'Sector 21, Noida, UP', schoolName: 'Delhi Public School, Noida',
    bio: 'Aspiring engineer. Love Mathematics and coding.',
    joinedEducators: [educator1._id, educator2._id]
  });

  await Student.create({
    user: student2._id, fatherName: 'Vijay Patel', motherName: 'Rekha Patel',
    currentClass: 'Class 11 (Commerce)', lastClassMarks: 82,
    address: 'Andheri West, Mumbai', schoolName: 'St. Xavier\'s High School',
    bio: 'Commerce student interested in finance and economics.',
    joinedEducators: [educator1._id]
  });

  await Parent.create({
    user: parent1._id, studentName: 'Amit Kumar', linkedStudent: student1._id
  });

  // ── Attendance ────────────────────────────────────────────
  const dates = Array.from({ length: 20 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d;
  });

  const statuses = ['Present', 'Present', 'Present', 'Absent', 'Present', 'Late', 'Present', 'Present', 'Present', 'Present'];
  for (let i = 0; i < dates.length; i++) {
    await Attendance.create({
      educator: educator1._id, student: student1._id,
      date: dates[i], status: statuses[i % statuses.length],
      subject: 'Mathematics'
    });
    await Attendance.create({
      educator: educator1._id, student: student2._id,
      date: dates[i], status: i % 5 === 0 ? 'Absent' : 'Present',
      subject: 'Physics'
    });
  }

  // ── Content ────────────────────────────────────────────────
  const note1 = await Content.create({
    educator: educator1._id, title: 'Calculus – Differentiation Notes',
    description: 'Complete notes covering limits, derivatives, and applications of differentiation.',
    type: 'note', isPublished: true
  });

  const assign1 = await Content.create({
    educator: educator1._id, title: 'Integration Practice Problems',
    description: 'Solve all 20 problems and submit before the due date.',
    type: 'assignment', dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), maxMarks: 50, isPublished: true
  });

  await Content.create({
    educator: educator1._id, title: 'Chapter 5 – Thermodynamics Test',
    description: 'Online test covering laws of thermodynamics. Duration: 1 hour.',
    type: 'test', maxMarks: 100, isPublished: true
  });

  await Content.create({
    educator: educator2._id, title: 'Introduction to Essay Writing',
    description: 'Video lecture on structuring argumentative essays.',
    type: 'lecture', isPublished: true
  });

  // ── Quiz ────────────────────────────────────────────────────
  await Quiz.create({
    educator: educator1._id,
    title: 'Basic Algebra Quiz',
    subject: 'Mathematics',
    description: 'Test your understanding of algebraic expressions and equations.',
    timeLimit: 20,
    isActive: true,
    questions: [
      {
        question: 'What is the value of x in: 2x + 4 = 10?',
        options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
        correctAnswer: 1, marks: 2
      },
      {
        question: 'Simplify: (x² + 2x + 1) / (x + 1)',
        options: ['x + 1', 'x - 1', 'x² + 1', 'x + 2'],
        correctAnswer: 0, marks: 2
      },
      {
        question: 'What is the slope of the line y = 3x + 5?',
        options: ['5', '3', '8', '15'],
        correctAnswer: 1, marks: 2
      },
      {
        question: 'Solve: x² - 9 = 0',
        options: ['x = 3', 'x = ±3', 'x = 9', 'x = ±9'],
        correctAnswer: 1, marks: 2
      },
      {
        question: 'What is the quadratic formula?',
        options: [
          'x = -b ± √(b²-4ac) / 2a',
          'x = b ± √(b²-4ac) / 2a',
          'x = -b ± √(b²+4ac) / 2a',
          'x = -b ± √(b²-4ac) / a'
        ],
        correctAnswer: 0, marks: 2
      }
    ]
  });

  // ── Fees ────────────────────────────────────────────────────
  const months = ['2024-10', '2024-11', '2024-12'];
  for (const month of months) {
    await Fee.create({
      student: student1._id, educator: educator1._id,
      amount: 2000, month,
      status: month === '2024-12' ? 'pending' : 'paid',
      paidAt: month !== '2024-12' ? new Date() : undefined,
      transactionId: month !== '2024-12' ? `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}` : undefined
    });
  }

  await Fee.create({
    student: student2._id, educator: educator1._id,
    amount: 2000, month: '2024-12', status: 'pending'
  });

  // ── Notifications ────────────────────────────────────────────
  await Notification.create({
    sender: educator1._id,
    recipients: [student1._id, student2._id],
    title: '📅 Class Rescheduled',
    message: "Tomorrow's Mathematics class is rescheduled to 5 PM instead of 4 PM. Please update your schedule accordingly.",
    type: 'announcement'
  });

  await Notification.create({
    sender: educator1._id,
    recipients: [student1._id, student2._id],
    title: '📝 Assignment Due Reminder',
    message: 'The Integration Practice Problems assignment is due in 7 days. Please submit on time to avoid late penalties.',
    type: 'reminder'
  });

  await Notification.create({
    sender: educator1._id,
    recipients: [student1._id, student2._id],
    title: '💳 Fee Reminder – December 2024',
    message: 'Your fee for December 2024 is due. Please pay ₹2000 via UPI at the earliest.',
    type: 'fee'
  });

  console.log('✅ Seed complete!');
  console.log('\n📋 Demo Credentials:');
  console.log('─────────────────────────────────');
  console.log('👨‍🏫 Educator 1 : teacher1 / pass123');
  console.log('👨‍🏫 Educator 2 : teacher2 / pass123');
  console.log('🎓 Student 1  : student1 / pass123');
  console.log('🎓 Student 2  : student2 / pass123');
  console.log('👨‍👩‍👦 Parent 1   : parent1  / pass123');
  console.log('─────────────────────────────────\n');

  mongoose.connection.close();
}

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  mongoose.connection.close();
  process.exit(1);
});
