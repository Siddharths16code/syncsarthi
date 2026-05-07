import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { useNavigate } from 'react-router-dom';

export default function StudentHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ educators: 0, pending: 0, attendance: 0, score: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const BASE = '/student/dashboard';

  useEffect(() => {
    const load = async () => {
      try {
        const [profRes, attRes] = await Promise.all([
          api.get(`/students/${user.id}`),
          api.get('/attendance/student')
        ]);
        const profile = profRes.data;
        const att = attRes.data;
        const present = att.filter(a => a.status === 'Present').length;
        const pct = att.length ? Math.round((present / att.length) * 100) : 0;
        setStats({
          educators: profile.joinedEducators?.length || 0,
          attendance: pct
        });
      } catch (e) {}
      finally { setLoading(false); }
    };
    load();
  }, [user.id]);

  const quickLinks = [
    { icon: '📚', label: 'Study Materials', path: `${BASE}/materials`, color: '#818CF8' },
    { icon: '🧠', label: 'Attempt Quiz', path: `${BASE}/quiz`, color: '#06B6D4' },
    { icon: '📝', label: 'Self Study', path: `${BASE}/self-study`, color: '#10B981' },
    { icon: '🔍', label: 'Find Teachers', path: `${BASE}/find-educators`, color: '#F59E0B' },
    { icon: '💳', label: 'Pay Fees', path: `${BASE}/fees`, color: '#EF4444' },
    { icon: '✅', label: 'Attendance', path: `${BASE}/attendance`, color: '#7C3AED' },
  ];

  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.4s ease' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontFamily: 'Syne, sans-serif', marginBottom: 6 }}>
          Good morning, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>Here's your learning overview for today</p>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {[
          { label: 'Educators Joined', value: stats.educators, icon: '👨‍🏫', color: '#818CF8' },
          { label: 'Attendance %', value: `${stats.attendance}%`, icon: '✅', color: '#10B981' },
          { label: 'Materials', value: '—', icon: '📚', color: '#06B6D4' },
          { label: 'Quizzes Done', value: '—', icon: '🧠', color: '#F59E0B' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}99)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {loading ? '...' : s.value}
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick access */}
      <h2 style={{ fontSize: 18, fontFamily: 'Syne, sans-serif', marginBottom: 16 }}>Quick Access</h2>
      <div className="grid-3" style={{ marginBottom: 32 }}>
        {quickLinks.map((l, i) => (
          <button key={i} onClick={() => navigate(l.path)} style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: '24px 20px',
            display: 'flex', alignItems: 'center', gap: 14,
            cursor: 'pointer', transition: 'all 0.2s ease', textAlign: 'left',
            color: 'var(--text)'
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = l.color; e.currentTarget.style.boxShadow = `0 4px 20px ${l.color}30`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <span style={{ fontSize: 28 }}>{l.icon}</span>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 15 }}>{l.label}</span>
          </button>
        ))}
      </div>

      {/* Motivational */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(6,182,212,0.1))',
        border: '1px solid rgba(79,70,229,0.2)', borderRadius: 'var(--radius)',
        padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 20
      }}>
        <span style={{ fontSize: 42 }}>💡</span>
        <div>
          <h3 style={{ fontSize: 16, fontFamily: 'Syne, sans-serif', marginBottom: 6 }}>Today's Tip</h3>
          <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.6 }}>
            "The secret of getting ahead is getting started." Break your study sessions into 25-minute focused blocks with 5-minute breaks (Pomodoro method).
          </p>
        </div>
      </div>
    </div>
  );
}
