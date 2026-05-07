import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const roles = [
  { id: 'student', emoji: '🎓', title: 'Student', desc: 'Access study materials and track your learning' },
  { id: 'educator', emoji: '👨‍🏫', title: 'Educator', desc: 'Manage classes, students and educational content' },
  { id: 'parent', emoji: '👨‍👩‍👦', title: 'Parent', desc: "Monitor your child's progress and communicate with teachers" }
];

export default function Register() {
  const [step, setStep] = useState(1); // 1: role select, 2: form, 3: OTP
  const [role, setRole] = useState('');
  const [form, setForm] = useState({});
  const [otp, setOtp] = useState('');
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleRegister = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { ...form, role });
      setUserId(res.data.userId);
      if (res.data.otp) toast(`Dev OTP: ${res.data.otp}`, { icon: '🔑', duration: 10000 });
      toast.success('OTP sent to your email!');
      setStep(3);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const handleOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', { userId, otp });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      toast.success('Account verified! Welcome to SyncSarthi 🎉');
      navigate(`/${res.data.user.role}/dashboard`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid OTP');
    } finally { setLoading(false); }
  };

  const inputProps = (key, placeholder, type = 'text') => ({
    className: 'form-control', type, placeholder,
    value: form[key] || '',
    onChange: e => set(key, e.target.value),
    required: true
  });

  const renderFields = () => {
    if (role === 'student') return (
      <>
        <div className="grid-2">
          <div className="form-group"><label>Full Name</label><input {...inputProps('name', 'Your full name')} /></div>
          <div className="form-group"><label>Mobile</label><input {...inputProps('mobile', '10-digit number', 'tel')} /></div>
        </div>
        <div className="form-group"><label>Email</label><input {...inputProps('email', 'your@email.com', 'email')} /></div>
        <div className="grid-2">
          <div className="form-group"><label>Father's Name</label><input {...inputProps('fatherName', "Father's name")} /></div>
          <div className="form-group"><label>Mother's Name</label><input {...inputProps('motherName', "Mother's name")} /></div>
        </div>
        <div className="grid-2">
          <div className="form-group"><label>Current Class</label><input {...inputProps('currentClass', 'e.g. Class 10, B.Tech')} /></div>
          <div className="form-group"><label>Last Class Marks (%)</label><input {...inputProps('lastClassMarks', 'e.g. 85', 'number')} /></div>
        </div>
        <div className="form-group"><label>School/College Name</label><input {...inputProps('schoolName', 'Institution name')} /></div>
        <div className="form-group"><label>Address</label><input {...inputProps('address', 'Your address')} /></div>
      </>
    );
    if (role === 'educator') return (
      <>
        <div className="grid-2">
          <div className="form-group"><label>Full Name</label><input {...inputProps('name', 'Your full name')} /></div>
          <div className="form-group"><label>Mobile</label><input {...inputProps('mobile', '10-digit number', 'tel')} /></div>
        </div>
        <div className="form-group"><label>Email</label><input {...inputProps('email', 'your@email.com', 'email')} /></div>
        <div className="form-group"><label>Address</label><input {...inputProps('address', 'Your address')} /></div>
        <div className="grid-2">
          <div className="form-group">
            <label>Teaching Mode</label>
            <select className="form-control" value={form.teachingMode || ''} onChange={e => set('teachingMode', e.target.value)} required>
              <option value="">Select mode</option>
              <option>Online</option><option>Offline</option><option>Both</option>
            </select>
          </div>
          <div className="form-group">
            <label>Organization Type</label>
            <select className="form-control" value={form.organizationType || ''} onChange={e => set('organizationType', e.target.value)} required>
              <option value="">Select type</option>
              <option>Organization</option><option>Individual</option>
            </select>
          </div>
        </div>
        {form.organizationType === 'Organization' && (
          <div className="form-group"><label>Organization Name</label><input {...inputProps('organizationName', 'Org name')} /></div>
        )}
        <div className="grid-2">
          <div className="form-group">
            <label>Experience Level</label>
            <select className="form-control" value={form.experienceLevel || ''} onChange={e => set('experienceLevel', e.target.value)} required>
              <option value="">Select</option>
              <option>Fresher</option><option>Experienced</option>
            </select>
          </div>
          {form.experienceLevel === 'Experienced' && (
            <div className="form-group"><label>Years of Experience</label><input {...inputProps('experienceYears', 'Years', 'number')} /></div>
          )}
        </div>
      </>
    );
    if (role === 'parent') return (
      <>
        <div className="grid-2">
          <div className="form-group"><label>Parent Name</label><input {...inputProps('name', 'Your name')} /></div>
          <div className="form-group"><label>Mobile</label><input {...inputProps('mobile', '10-digit number', 'tel')} /></div>
        </div>
        <div className="form-group"><label>Email</label><input {...inputProps('email', 'your@email.com', 'email')} /></div>
        <div className="form-group"><label>Child's Name</label><input {...inputProps('studentName', "Your child's name")} /></div>
      </>
    );
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', padding: '24px', position: 'relative'
    }}>
      <div style={{
        position: 'absolute', top: 0, right: '15%', width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none'
      }} />

      <div style={{ width: '100%', maxWidth: step === 2 ? 580 : 440, animation: 'fadeIn 0.4s ease' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white'
            }}>S</div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800 }}>
              Sync<span style={{ color: 'var(--primary-light)' }}>Sarthi</span>
            </span>
          </Link>

          {/* Step indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
            {[1, 2, 3].map(s => (
              <div key={s} style={{
                height: 4, width: s === step ? 32 : 16, borderRadius: 2,
                background: s <= step ? 'var(--primary)' : 'var(--border)',
                transition: 'all 0.3s ease'
              }} />
            ))}
          </div>

          <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>
            {step === 1 ? 'Create Account' : step === 2 ? `Register as ${role.charAt(0).toUpperCase() + role.slice(1)}` : 'Verify OTP'}
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 6 }}>
            {step === 1 ? 'Choose your role to get started' : step === 2 ? 'Fill in your details below' : 'Check your email for the OTP'}
          </p>
        </div>

        {/* Step 1: Role Selection */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {roles.map(r => (
              <div key={r.id} onClick={() => { setRole(r.id); setStep(2); }}
                style={{
                  background: 'var(--card)', border: `1px solid ${role === r.id ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius)', padding: '20px 24px',
                  display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary-light)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <span style={{ fontSize: 32 }}>{r.emoji}</span>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16 }}>{r.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 2 }}>{r.desc}</div>
                </div>
                <span style={{ marginLeft: 'auto', color: 'var(--text3)' }}>→</span>
              </div>
            ))}
            <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text2)', marginTop: 8 }}>
              Already registered? <Link to="/login" style={{ color: 'var(--primary-light)', fontWeight: 600 }}>Sign in</Link>
            </p>
          </div>
        )}

        {/* Step 2: Form */}
        {step === 2 && (
          <div className="card" style={{ padding: 28 }}>
            <button onClick={() => setStep(1)} className="btn btn-outline btn-sm" style={{ marginBottom: 20 }}>← Back</button>
            <form onSubmit={handleRegister}>
              {renderFields()}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, marginTop: 8 }}>
                <div className="grid-2">
                  <div className="form-group"><label>Username</label><input {...inputProps('username', 'Unique username')} /></div>
                  <div className="form-group"><label>Password</label><input {...inputProps('password', 'Min 6 chars', 'password')} /></div>
                </div>
                <div className="form-group"><label>Confirm Password</label><input {...inputProps('confirmPassword', 'Repeat password', 'password')} /></div>
              </div>
              <button className="btn btn-primary btn-lg" type="submit" disabled={loading} style={{ width: '100%' }}>
                {loading ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : 'Send OTP & Continue'}
              </button>
            </form>
          </div>
        )}

        {/* Step 3: OTP */}
        {step === 3 && (
          <div className="card" style={{ padding: 32, textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📬</div>
            <p style={{ color: 'var(--text2)', marginBottom: 32, fontSize: 14, lineHeight: 1.6 }}>
              We sent a 6-digit OTP to <strong style={{ color: 'var(--text)' }}>{form.email}</strong>.
              Enter it below to verify your account.
            </p>
            <form onSubmit={handleOTP}>
              <div className="form-group">
                <input
                  className="form-control"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  maxLength={6}
                  style={{ textAlign: 'center', fontSize: 24, letterSpacing: 8, fontFamily: 'Syne, sans-serif' }}
                  required
                />
              </div>
              <button className="btn btn-primary btn-lg" type="submit" disabled={loading} style={{ width: '100%' }}>
                {loading ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : 'Verify Account'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
