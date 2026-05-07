import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) { toast.error('Please fill all fields'); return; }
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.user, res.data.token);
      toast.success(`Welcome back, ${res.data.user.name}!`);
      navigate(`/${res.data.user.role}/dashboard`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', padding: 24, position: 'relative'
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', top: '20%', left: '20%', width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(79,70,229,0.15), transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none'
      }} />

      <div style={{ width: '100%', maxWidth: 420, animation: 'fadeIn 0.5s ease' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white'
            }}>S</div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800 }}>
              Sync<span style={{ color: 'var(--primary-light)' }}>Sarthi</span>
            </span>
          </Link>
          <h1 style={{ marginTop: 24, fontSize: 28, fontFamily: 'Syne, sans-serif' }}>Welcome back</h1>
          <p style={{ color: 'var(--text2)', marginTop: 6, fontSize: 14 }}>Sign in to your account</p>
        </div>

        <div className="card" style={{ padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username or Email</label>
              <input
                className="form-control"
                placeholder="Enter your username or email"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button className="btn btn-primary btn-lg" type="submit" disabled={loading}
              style={{ width: '100%', marginTop: 8 }}>
              {loading ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : 'Sign In'}
            </button>
          </form>

          <div style={{
            margin: '24px 0', borderTop: '1px solid var(--border)',
            textAlign: 'center', position: 'relative'
          }}>
            <span style={{
              background: 'var(--card)', padding: '0 12px',
              color: 'var(--text3)', fontSize: 12, position: 'absolute',
              top: -9, left: '50%', transform: 'translateX(-50%)'
            }}>Role auto-detected on login</span>
          </div>

          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text2)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--primary-light)', fontWeight: 600 }}>Register here</Link>
          </p>
        </div>

        {/* Demo credentials */}
        <div style={{
          marginTop: 20, padding: 16, borderRadius: 'var(--radius-sm)',
          background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)',
          fontSize: 12, color: 'var(--text2)'
        }}>
          <strong style={{ color: 'var(--accent)' }}>Demo Accounts:</strong><br />
          Student: <code>student1 / pass123</code> &nbsp;|&nbsp;
          Educator: <code>teacher1 / pass123</code>
        </div>
      </div>
    </div>
  );
}
