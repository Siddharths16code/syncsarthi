import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const features = [
  { icon: '🎓', title: 'Student Portal', desc: 'Track progress, access materials, submit assignments and manage your learning journey in one place.' },
  { icon: '👨‍🏫', title: 'Educator Hub', desc: 'Manage students, schedule classes, upload content, track attendance and communicate with parents.' },
  { icon: '👨‍👩‍👦', title: 'Parent Dashboard', desc: "Stay updated on your child's attendance, performance, fee status and communicate with educators." },
  { icon: '📊', title: 'Performance Analytics', desc: 'Detailed insights on test scores, quiz results and assignment performance with visual charts.' },
  { icon: '🔔', title: 'Smart Notifications', desc: 'Real-time alerts for class schedules, announcements, fee reminders and academic updates.' },
  { icon: '💳', title: 'Fee Management', desc: 'Seamless UPI-based payment system with transaction tracking for educators and students.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', overflowX: 'hidden' }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(15,15,26,0.8)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white'
          }}>S</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>
            Sync<span style={{ color: 'var(--primary-light)' }}>Sarthi</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
          <button className="btn btn-primary" onClick={() => navigate('/register')}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        padding: '100px 24px 60px', position: 'relative'
      }}>
        {/* Background orbs */}
        <div style={{
          position: 'absolute', top: '20%', left: '10%', width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(79,70,229,0.2), transparent 70%)',
          borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '5%', width: 350, height: 350,
          background: 'radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%)',
          borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none'
        }} />

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(79,70,229,0.15)', border: '1px solid rgba(79,70,229,0.3)',
          borderRadius: 20, padding: '6px 16px', marginBottom: 24,
          fontSize: 13, color: 'var(--primary-light)', fontWeight: 500
        }}>
          ✨ The Complete Education Management Platform
        </div>

        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(40px, 7vw, 80px)', lineHeight: 1.1,
          marginBottom: 20, maxWidth: 900
        }}>
          Manage the{' '}
          <span style={{
            background: 'linear-gradient(135deg, #818CF8, #06B6D4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            3 Dimensions
          </span>{' '}
          of Education
        </h1>

        <p style={{
          fontSize: 18, color: 'var(--text2)', maxWidth: 620,
          lineHeight: 1.7, marginBottom: 40
        }}>
          SyncSarthi unifies Students, Educators, and Parents on one intelligent platform —
          from attendance to analytics, content to communication.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/register')}>
            🚀 Start Free Today
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => navigate('/login')}>
            Sign In →
          </button>
        </div>

        {/* Role cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
          marginTop: 72, maxWidth: 800, width: '100%'
        }}>
          {[
            { emoji: '🎓', label: 'Students', color: '#818CF8', desc: 'Learn & Grow' },
            { emoji: '👨‍🏫', label: 'Educators', color: '#06B6D4', desc: 'Teach & Track' },
            { emoji: '👨‍👩‍👦', label: 'Parents', color: '#10B981', desc: 'Monitor & Support' }
          ].map(r => (
            <div key={r.label} className="glass" style={{
              borderRadius: 'var(--radius)', padding: '24px 20px', textAlign: 'center',
              cursor: 'pointer', transition: 'all 0.3s ease'
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = r.color}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              onClick={() => navigate('/register')}
            >
              <div style={{ fontSize: 36, marginBottom: 8 }}>{r.emoji}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: r.color }}>{r.label}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', marginBottom: 16 }}>
            Everything You Need, <span className="gradient-text">In One Place</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: 16 }}>Powerful features designed for the modern education ecosystem</p>
        </div>
        <div className="grid-3">
          {features.map((f, i) => (
            <div key={i} className="card" style={{
              animationDelay: `${i * 0.1}s`, transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontSize: 18, marginBottom: 8, fontFamily: 'Syne, sans-serif' }}>{f.title}</h3>
              <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px 24px', textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(79,70,229,0.1), rgba(6,182,212,0.05))',
        borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)'
      }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', marginBottom: 16 }}>
          Ready to Transform Education?
        </h2>
        <p style={{ color: 'var(--text2)', marginBottom: 32, fontSize: 16 }}>
          Join thousands of students, educators, and parents already on SyncSarthi.
        </p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/register')} style={{ animation: 'glow 3s ease infinite' }}>
          Create Your Account — It's Free
        </button>
      </section>

      {/* Footer */}
      <footer style={{ padding: '32px 48px', textAlign: 'center', color: 'var(--text3)', fontSize: 13 }}>
        © 2024 SyncSarthi — Manager of 3 Dimensions of Education
      </footer>
    </div>
  );
}
