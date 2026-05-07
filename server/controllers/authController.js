const User = require('../models/User');
const Student = require('../models/Student');
const Educator = require('../models/Educator');
const Parent = require('../models/Parent');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Generate OTP (6-digit)
const generateOTP = () => crypto.randomInt(100000, 999999).toString();

// @POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { role, username, email, password, name, mobile, ...extra } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Username or email already exists' });
    }

    // Create base user
    const user = new User({ username, email, password, role, name, mobile });
    
    // Generate OTP
    const otp = generateOTP();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save();

    // Create role-specific profile
    if (role === 'student') {
      await Student.create({
        user: user._id,
        fatherName: extra.fatherName,
        motherName: extra.motherName,
        currentClass: extra.currentClass,
        lastClassMarks: extra.lastClassMarks,
        address: extra.address,
        schoolName: extra.schoolName
      });
    } else if (role === 'educator') {
      await Educator.create({
        user: user._id,
        address: extra.address,
        teachingMode: extra.teachingMode || 'Both',
        organizationType: extra.organizationType || 'Individual',
        organizationName: extra.organizationName,
        experienceLevel: extra.experienceLevel || 'Fresher',
        experienceYears: extra.experienceYears || 0
      });
    } else if (role === 'parent') {
      await Parent.create({
        user: user._id,
        studentName: extra.studentName
      });
    }

    // In production: send OTP via email/SMS
    // For demo, return OTP in response
    console.log(`OTP for ${email}: ${otp}`);

    res.status(201).json({
      message: 'Registration successful. Please verify OTP.',
      userId: user._id,
      otp: process.env.NODE_ENV === 'development' ? otp : undefined
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @POST /api/auth/verify-otp
exports.verifyOTP = async (req, res) => {
  try {
    const { userId, otp } = req.body;
    const user = await User.findById(userId);
    
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.isVerified) return res.status(400).json({ message: 'Already verified' });
    if (user.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });
    if (user.otpExpiry < new Date()) return res.status(400).json({ message: 'OTP expired' });

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    const token = generateToken(user._id);
    res.json({
      message: 'Verification successful',
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email, username: user.username }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await User.findOne({ $or: [{ username }, { email: username }] });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    if (!user.isVerified) return res.status(400).json({ message: 'Please verify your email first', userId: user._id });

    const token = generateToken(user._id);
    res.json({
      message: 'Login successful',
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email, username: user.username, profilePhoto: user.profilePhoto }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const user = req.user;
    let profile = null;

    if (user.role === 'student') profile = await Student.findOne({ user: user._id });
    else if (user.role === 'educator') profile = await Educator.findOne({ user: user._id });
    else if (user.role === 'parent') profile = await Parent.findOne({ user: user._id });

    res.json({ user, profile });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
