import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';

// ──────────────────────────────────────────────────────────
// ATTENDANCE
// ──────────────────────────────────────────────────────────
export function StudentAttendance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/attendance/student').then(r => setRecords(r.data))
      .catch(() => toast.error('Failed to load attendance'))
      .finally(() => setLoading(false));
  }, []);

  const present = records.filter(r => r.status === 'Present').length;
  const pct = records.length ? Math.round((present / records.length) * 100) : 0;

  return (
    <div style={{ padding: 32, animation: 'fadeIn 0.4s ease' }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Attendance</h1>
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Classes', value: records.length, color: '#818CF8' },
          { label: 'Present', value: present, color: '#10B981' },
          { label: 'Attendance %', value: `${pct}%`, color: pct >= 75 ? '#10B981' : '#EF4444' }
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="card" style={{ marginBottom: 24, padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
          <span>Overall Attendance</span>
          <span style={{ color: pct >= 75 ? 'var(--accent2)' : 'var(--danger)' }}>{pct}%</span>
        </div>
        <div style={{ height: 8, background: 'var(--bg3)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: pct >= 75 ? 'var(--accent2)' : 'var(--danger)', borderRadius: 4, transition: 'width 1s ease' }} />
        </div>
        {pct < 75 && <p style={{ color: 'var(--danger)', fontSize: 12, marginTop: 8 }}>⚠️ Attendance below 75% — Please attend more classes</p>}
      </div>

      <div className="table-wrapper">
        <table>
          <thead><tr><th>Date</th><th>Educator</th><th>Status</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={3} style={{ textAlign: 'center', padding: 24 }}><div className="spinner" style={{ margin: 'auto' }} /></td></tr>
              : records.map(r => (
                <tr key={r._id}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.educator?.name || '—'}</td>
                  <td><span className={`badge badge-${r.status === 'Present' ? 'success' : r.status === 'Late' ? 'warning' : 'danger'}`}>{r.status}</span></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// QUIZ
// ──────────────────────────────────────────────────────────
export function StudentQuiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    api.get('/quiz/student').then(r => setQuizzes(r.data))
      .finally(() => setLoading(false));
  }, []);

  const startQuiz = async (quiz) => {
    const res = await api.get(`/quiz/${quiz._id}`);
    setActive(res.data);
    setAnswers(new Array(res.data.questions.length).fill(null));
    setResult(null);
  };

  const submitQuiz = async () => {
    try {
      const res = await api.post(`/quiz/${active._id}/submit`, { answers });
      setResult(res.data);
      setActive(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    }
  };

  if (active) return (
    <div style={{ padding: 32, maxWidth: 700 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22 }}>{active.title}</h2>
        <button className="btn btn-outline btn-sm" onClick={() => setActive(null)}>✕ Exit</button>
      </div>
      {active.questions.map((q, qi) => (
        <div key={qi} className="card" style={{ marginBottom: 16, padding: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>Q{qi + 1}. {q.question}</div>
          {q.options.map((opt, oi) => (
            <label key={oi} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
              borderRadius: 8, marginBottom: 8, cursor: 'pointer',
              background: answers[qi] === oi ? 'rgba(79,70,229,0.15)' : 'var(--bg3)',
              border: `1px solid ${answers[qi] === oi ? 'var(--primary)' : 'var(--border)'}`,
              transition: 'all 0.15s'
            }}>
              <input type="radio" name={`q${qi}`} style={{ accentColor: 'var(--primary)' }}
                checked={answers[qi] === oi} onChange={() => setAnswers(a => { const n = [...a]; n[qi] = oi; return n; })} />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={submitQuiz}>
        Submit Quiz
      </button>
    </div>
  );

  if (result) return (
    <div style={{ padding: 32, textAlign: 'center' }}>
      <div style={{ fontSize: 64 }}>{result.score >= result.totalMarks * 0.6 ? '🎉' : '😅'}</div>
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, margin: '16px 0 8px' }}>Quiz Completed!</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 24 }}>
        You scored <strong style={{ color: 'var(--primary-light)', fontSize: 24 }}>{result.score}</strong> out of <strong>{result.totalMarks}</strong>
      </p>
      <div style={{ width: 120, height: 120, borderRadius: '50%', margin: '0 auto 24px', position: 'relative', background: 'var(--bg3)' }}>
        <svg viewBox="0 0 36 36" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" strokeWidth="2.5" />
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--primary)" strokeWidth="2.5"
            strokeDasharray={`${(result.score / result.totalMarks) * 100} 100`} strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20 }}>
          {Math.round((result.score / result.totalMarks) * 100)}%
        </div>
      </div>
      <button className="btn btn-primary" onClick={() => setResult(null)}>← Back to Quizzes</button>
    </div>
  );

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Quizzes</h1>
      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : quizzes.length === 0
          ? <div className="empty-state"><div className="icon">🧠</div><p>No quizzes available yet</p></div>
          : <div className="grid-2">
              {quizzes.map(q => (
                <div key={q._id} className="card" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div style={{ fontSize: 28 }}>🧠</div>
                    {q.subject && <span className="badge badge-primary">{q.subject}</span>}
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, marginBottom: 8 }}>{q.title}</h3>
                  <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 16 }}>
                    {q.questions?.length || 0} questions · {q.timeLimit} min
                  </p>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>By {q.educator?.name}</div>
                  <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => startQuiz(q)}>
                    Start Quiz →
                  </button>
                </div>
              ))}
            </div>
      }
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// FEES
// ──────────────────────────────────────────────────────────
export function StudentFees() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payModal, setPayModal] = useState(null);
  const [txnId, setTxnId] = useState('');

  useEffect(() => {
    api.get('/fees/student').then(r => setFees(r.data)).finally(() => setLoading(false));
  }, []);

  const handlePay = async () => {
    try {
      await api.put(`/fees/${payModal._id}/pay`, { transactionId: txnId });
      toast.success('Payment recorded!');
      setPayModal(null);
      setTxnId('');
      const r = await api.get('/fees/student');
      setFees(r.data);
    } catch { toast.error('Failed to record payment'); }
  };

  const pending = fees.filter(f => f.status === 'pending');
  const paid = fees.filter(f => f.status === 'paid');

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Fee Management</h1>
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Pending', value: pending.length, color: '#F59E0B' },
          { label: 'Paid', value: paid.length, color: '#10B981' },
          { label: 'Total Due', value: `₹${pending.reduce((s, f) => s + f.amount, 0)}`, color: '#EF4444' }
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: 28 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : fees.length === 0
          ? <div className="empty-state"><div className="icon">💳</div><p>No fee records yet</p></div>
          : <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {fees.map(f => (
                <div key={f._id} className="card" style={{ padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>₹{f.amount}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>
                      {f.educator?.name} · {f.month}
                      {f.paidAt && <span style={{ marginLeft: 8 }}>· Paid: {new Date(f.paidAt).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <span className={`badge badge-${f.status === 'paid' ? 'success' : f.status === 'overdue' ? 'danger' : 'warning'}`}>{f.status}</span>
                  {f.status === 'pending' && (
                    <button className="btn btn-primary btn-sm" onClick={() => setPayModal(f)}>Pay Now</button>
                  )}
                </div>
              ))}
            </div>
      }

      {payModal && (
        <div className="modal-overlay" onClick={() => setPayModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Pay Fee — ₹{payModal.amount}</h3>
              <button className="modal-close" onClick={() => setPayModal(null)}>✕</button>
            </div>
            <div style={{ textAlign: 'center', padding: '20px 0', marginBottom: 20 }}>
              <div style={{ width: 140, height: 140, background: 'var(--bg3)', borderRadius: 12, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'var(--text3)' }}>
                📱 UPI QR Code<br />(from educator)
              </div>
              <p style={{ fontSize: 12, color: 'var(--text2)' }}>Scan QR code to pay ₹{payModal.amount} via UPI</p>
            </div>
            <div className="form-group">
              <label>Transaction ID / UTR Number</label>
              <input className="form-control" placeholder="Enter your transaction ID" value={txnId} onChange={e => setTxnId(e.target.value)} />
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handlePay} disabled={!txnId}>
              Confirm Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// SELF STUDY
// ──────────────────────────────────────────────────────────
export function StudentSelfStudy() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/students/me`).catch(() => {})
      .finally(() => setLoading(false));
    // Load from profile
    api.get('/auth/me').then(r => setTodos(r.data.profile?.todoList || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;
    try {
      const res = await api.post('/students/todo', { task: newTask });
      setTodos(res.data);
      setNewTask('');
    } catch { toast.error('Failed to add task'); }
  };

  const toggleTask = async (id, done) => {
    try {
      const res = await api.put(`/students/todo/${id}`, { done: !done });
      setTodos(res.data);
    } catch { toast.error('Failed to update'); }
  };

  const deleteTask = async (id) => {
    try {
      const res = await api.delete(`/students/todo/${id}`);
      setTodos(res.data);
    } catch { toast.error('Failed to delete'); }
  };

  const done = todos.filter(t => t.done).length;

  return (
    <div style={{ padding: 32, maxWidth: 700 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>Self Study</h1>
        <span className="badge badge-primary">{done}/{todos.length} done</span>
      </div>

      {/* Progress */}
      {todos.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ height: 6, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(done / todos.length) * 100}%`, background: 'linear-gradient(90deg, var(--primary), var(--accent))', borderRadius: 3, transition: 'width 0.5s ease' }} />
          </div>
        </div>
      )}

      {/* Add task */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        <input className="form-control" placeholder="Add a new study task..." value={newTask}
          onChange={e => setNewTask(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && addTask()} />
        <button className="btn btn-primary" onClick={addTask}>+ Add</button>
      </div>

      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : todos.length === 0
          ? <div className="empty-state"><div className="icon">📝</div><p>Add your first study task above</p></div>
          : <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {todos.map(t => (
                <div key={t._id} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px',
                  background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10,
                  opacity: t.done ? 0.6 : 1, transition: 'all 0.2s'
                }}>
                  <input type="checkbox" checked={t.done} onChange={() => toggleTask(t._id, t.done)}
                    style={{ width: 18, height: 18, accentColor: 'var(--primary)', cursor: 'pointer' }} />
                  <span style={{ flex: 1, textDecoration: t.done ? 'line-through' : 'none', fontSize: 14 }}>{t.task}</span>
                  <button onClick={() => deleteTask(t._id)} style={{
                    background: 'none', border: 'none', color: 'var(--text3)',
                    cursor: 'pointer', fontSize: 16, padding: 4
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}
                  >🗑</button>
                </div>
              ))}
            </div>
      }
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// FIND EDUCATORS
// ──────────────────────────────────────────────────────────
export function FindEducators() {
  const [educators, setEducators] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get(`/educators?search=${search}`).then(r => setEducators(r.data)).finally(() => setLoading(false));
  }, [search]);

  const subscribe = async (educatorId) => {
    setSubscribing(educatorId);
    try {
      await api.post(`/educators/${educatorId}/subscribe`);
      toast.success('Subscribed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to subscribe');
    } finally { setSubscribing(null); }
  };

  return (
    <div style={{ padding: 32, animation: 'fadeIn 0.4s ease' }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 8 }}>Find Educators</h1>
      <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>Discover and subscribe to talented educators</p>

      <input className="form-control" style={{ marginBottom: 24, maxWidth: 400 }}
        placeholder="🔍 Search by name or subject..." value={search}
        onChange={e => setSearch(e.target.value)} />

      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : educators.length === 0
          ? <div className="empty-state"><div className="icon">🔍</div><p>No educators found</p></div>
          : <div className="grid-2">
              {educators.map(e => (
                <div key={e._id} className="card" style={{ padding: 24, cursor: 'pointer' }} onClick={() => setSelected(e)}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
                    <div className="avatar" style={{ width: 50, height: 50, fontSize: 20 }}>
                      {e.user?.profilePhoto
                        ? <img src={`http://localhost:5000${e.user.profilePhoto}`} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                        : e.user?.name?.charAt(0)
                      }
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, marginBottom: 4 }}>{e.user?.name}</h3>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <span className="badge badge-info">{e.teachingMode}</span>
                        {e.experienceLevel && <span className="badge badge-primary">{e.experienceLevel}</span>}
                      </div>
                    </div>
                  </div>
                  {e.subjects?.length > 0 && (
                    <div style={{ marginBottom: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {e.subjects.map((s, i) => <span key={i} className="badge" style={{ background: 'var(--bg3)', color: 'var(--text2)' }}>{s}</span>)}
                    </div>
                  )}
                  {e.bio && <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 14, lineHeight: 1.5 }}>{e.bio.slice(0, 80)}...</p>}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {e.fees ? <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--accent2)' }}>₹{e.fees}/mo</span> : <span style={{ color: 'var(--text3)', fontSize: 13 }}>Free</span>}
                    <button className="btn btn-primary btn-sm" disabled={subscribing === e.user?._id}
                      onClick={ev => { ev.stopPropagation(); subscribe(e.user?._id); }}>
                      {subscribing === e.user?._id ? '...' : '+ Subscribe'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
      }
    </div>
  );
}

export default { StudentAttendance, StudentQuiz, StudentFees, StudentSelfStudy, FindEducators };
