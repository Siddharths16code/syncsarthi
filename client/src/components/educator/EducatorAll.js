import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

// ──────────────────────────────────────────────────────────
// HOME
// ──────────────────────────────────────────────────────────
export function EducatorHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ students: 0, content: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/educators/students/enrolled').catch(() => ({ data: [] })),
      api.get('/content/educator').catch(() => ({ data: [] }))
    ]).then(([s, c]) => setStats({ students: s.data.length, content: c.data.length }));
  }, []);

  return (
    <div style={{ padding: 32, animation: 'fadeIn 0.4s ease' }}>
      <h1 style={{ fontSize: 28, fontFamily: 'Syne, sans-serif', marginBottom: 6 }}>
        Welcome, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: 32, fontSize: 14 }}>Manage your classes and students from here</p>
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {[
          { label: 'Enrolled Students', value: stats.students, icon: '👥', color: '#06B6D4' },
          { label: 'Content Uploaded', value: stats.content, icon: '📁', color: '#818CF8' },
          { label: 'Classes Today', value: '—', icon: '📅', color: '#10B981' },
          { label: 'Pending Fees', value: '—', icon: '💳', color: '#F59E0B' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}99)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.1), rgba(79,70,229,0.1))', border: '1px solid rgba(6,182,212,0.2)', borderRadius: 'var(--radius)', padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 20 }}>
        <span style={{ fontSize: 42 }}>🚀</span>
        <div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, marginBottom: 6 }}>Quick Tip</h3>
          <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.6 }}>Upload content regularly and mark attendance to keep students engaged. Use the Quiz generator to test their understanding!</p>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// PROFILE
// ──────────────────────────────────────────────────────────
export function EducatorProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);
  const [subjectInput, setSubjectInput] = useState('');

  useEffect(() => {
    api.get(`/educators/${user.id}`).then(r => {
      setProfile(r.data);
      setForm({ bio: r.data.bio || '', fees: r.data.fees || '', upiId: r.data.upiId || '', teachingMode: r.data.teachingMode || 'Both' });
    }).finally(() => setLoading(false));
  }, [user.id]);

  const addSubject = () => {
    if (!subjectInput.trim()) return;
    setForm(f => ({ ...f, subjects: [...(f.subjects || profile?.subjects || []), subjectInput.trim()] }));
    setSubjectInput('');
  };

  const removeSubject = (i) => {
    const subs = form.subjects || profile?.subjects || [];
    setForm(f => ({ ...f, subjects: subs.filter((_, idx) => idx !== i) }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach(k => {
        if (k === 'subjects') fd.append(k, JSON.stringify(form[k]));
        else fd.append(k, form[k]);
      });
      if (photoFile) fd.append('profilePhoto', photoFile);
      const res = await api.put('/educators/profile', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfile(p => ({ ...p, ...res.data.educator }));
      toast.success('Profile updated!');
      setEditing(false);
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  const subjects = form.subjects || profile?.subjects || [];

  return (
    <div style={{ padding: 32, maxWidth: 800 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>My Profile</h1>
        <button className={`btn ${editing ? 'btn-outline' : 'btn-primary'}`} onClick={() => setEditing(!editing)}>
          {editing ? '✕ Cancel' : '✏️ Edit'}
        </button>
      </div>

      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 24 }}>
          <div style={{ position: 'relative' }}>
            <div className="avatar" style={{ width: 90, height: 90, fontSize: 36 }}>
              {user.profilePhoto ? <img src={`http://localhost:5000${user.profilePhoto}`} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : user.name?.charAt(0)}
            </div>
            {editing && <label style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--accent)', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 13, border: '2px solid var(--bg)' }}>📷<input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => setPhotoFile(e.target.files[0])} /></label>}
          </div>
          <div>
            <h2 style={{ fontSize: 22, fontFamily: 'Syne, sans-serif', marginBottom: 4 }}>{user.name}</h2>
            <div style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 8 }}>@{user.username} · {user.email}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-info">{profile?.teachingMode}</span>
              <span className="badge badge-primary">{profile?.experienceLevel}</span>
              {profile?.experienceYears > 0 && <span className="badge" style={{ background: 'var(--bg3)', color: 'var(--text2)' }}>{profile.experienceYears} yrs exp</span>}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1 }}>Bio</label>
          {editing ? <textarea className="form-control" style={{ marginTop: 8 }} rows={3} value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} placeholder="Describe your teaching style..." />
            : <p style={{ marginTop: 8, color: 'var(--text2)', fontSize: 14, lineHeight: 1.7 }}>{profile?.bio || <span style={{ color: 'var(--text3)', fontStyle: 'italic' }}>No bio added</span>}</p>}
        </div>
      </div>

      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 16, fontFamily: 'Syne, sans-serif', marginBottom: 18 }}>Subjects & Fees</h3>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 8 }}>Subjects</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            {subjects.map((s, i) => (
              <span key={i} style={{ background: 'rgba(79,70,229,0.15)', color: 'var(--primary-light)', padding: '4px 12px', borderRadius: 20, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                {s} {editing && <span onClick={() => removeSubject(i)} style={{ cursor: 'pointer', opacity: 0.7 }}>✕</span>}
              </span>
            ))}
          </div>
          {editing && <div style={{ display: 'flex', gap: 8 }}>
            <input className="form-control" style={{ maxWidth: 200 }} placeholder="Add subject" value={subjectInput} onChange={e => setSubjectInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && addSubject()} />
            <button className="btn btn-outline btn-sm" onClick={addSubject}>+ Add</button>
          </div>}
        </div>

        <div className="grid-2">
          <div>
            <label style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 8 }}>Monthly Fees (₹)</label>
            {editing ? <input className="form-control" type="number" value={form.fees} onChange={e => setForm(f => ({ ...f, fees: e.target.value }))} /> : <div style={{ fontSize: 18, fontFamily: 'Syne, sans-serif', color: 'var(--accent2)' }}>₹{profile?.fees || 0}</div>}
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 8 }}>UPI ID</label>
            {editing ? <input className="form-control" value={form.upiId} onChange={e => setForm(f => ({ ...f, upiId: e.target.value }))} placeholder="your@upi" /> : <div style={{ fontSize: 14, color: 'var(--text2)' }}>{profile?.upiId || '—'}</div>}
          </div>
        </div>
      </div>

      {editing && <button className="btn btn-primary btn-lg" onClick={handleSave} disabled={saving} style={{ width: '100%' }}>
        {saving ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '💾 Save Changes'}
      </button>}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// STUDENTS
// ──────────────────────────────────────────────────────────
export function EducatorStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get('/educators/students/enrolled').then(r => setStudents(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>My Students ({students.length})</h1>
      </div>
      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : students.length === 0
          ? <div className="empty-state"><div className="icon">👥</div><p>No students enrolled yet</p></div>
          : <div className="grid-3">
              {students.map(s => (
                <div key={s._id} className="card" style={{ padding: 20, cursor: 'pointer' }} onClick={() => setSelected(s)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                    <div className="avatar" style={{ width: 46, height: 46 }}>
                      {s.profilePhoto ? <img src={`http://localhost:5000${s.profilePhoto}`} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : s.name?.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text3)' }}>@{s.username}</div>
                    </div>
                  </div>
                  {s.profile?.currentClass && <span className="badge badge-info" style={{ marginBottom: 8 }}>{s.profile.currentClass}</span>}
                  <div style={{ fontSize: 12, color: 'var(--text2)' }}>{s.email}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>{s.mobile}</div>
                </div>
              ))}
            </div>
      }

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Student Profile</h3>
              <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <div className="avatar avatar-lg">{selected.name?.charAt(0)}</div>
              <div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18 }}>{selected.name}</h3>
                <p style={{ color: 'var(--text2)', fontSize: 13 }}>{selected.email}</p>
              </div>
            </div>
            <div className="grid-2" style={{ gap: 16 }}>
              {[
                ['Class', selected.profile?.currentClass],
                ['School', selected.profile?.schoolName],
                ['Last Marks', selected.profile?.lastClassMarks ? `${selected.profile.lastClassMarks}%` : null],
                ['Mobile', selected.mobile],
              ].map(([l, v], i) => (
                <div key={i}>
                  <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{l}</div>
                  <div style={{ fontSize: 14, marginTop: 3, color: v ? 'var(--text)' : 'var(--text3)' }}>{v || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// ATTENDANCE
// ──────────────────────────────────────────────────────────
export function EducatorAttendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [exportMonth, setExportMonth] = useState('');

  useEffect(() => {
    api.get('/educators/students/enrolled').then(r => {
      setStudents(r.data);
      const init = {};
      r.data.forEach(s => init[s._id] = 'Present');
      setAttendance(init);
    }).finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const records = Object.entries(attendance).map(([studentId, status]) => ({ studentId, status }));
      await api.post('/attendance', { records, date });
      toast.success('Attendance saved!');
    } catch { toast.error('Failed to save attendance'); }
    finally { setSaving(false); }
  };

  const exportCSV = () => {
    if (!exportMonth) { toast.error('Select a month'); return; }
    window.open(`http://localhost:5000/api/attendance/export?month=${exportMonth}`, '_blank');
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>Attendance</h1>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input type="month" className="form-control" style={{ width: 160 }} value={exportMonth} onChange={e => setExportMonth(e.target.value)} />
          <button className="btn btn-success btn-sm" onClick={exportCSV}>📥 Export CSV</button>
        </div>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text3)', display: 'block', marginBottom: 6 }}>Date</label>
            <input type="date" className="form-control" style={{ width: 180 }} value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div style={{ marginTop: 18 }}>
            <span className="badge badge-success">{Object.values(attendance).filter(v => v === 'Present').length} Present</span>
            <span className="badge badge-danger" style={{ marginLeft: 8 }}>{Object.values(attendance).filter(v => v === 'Absent').length} Absent</span>
          </div>
        </div>

        {loading ? <div className="page-loader"><div className="spinner" /></div>
          : students.length === 0 ? <div className="empty-state"><p>No students enrolled</p></div>
            : <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {students.map(s => (
                  <div key={s._id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', background: 'var(--bg3)', borderRadius: 10 }}>
                    <div className="avatar" style={{ width: 36, height: 36, fontSize: 14 }}>{s.name?.charAt(0)}</div>
                    <div style={{ flex: 1, fontFamily: 'Syne, sans-serif', fontWeight: 500 }}>{s.name}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {['Present', 'Absent', 'Late'].map(status => (
                        <button key={status} onClick={() => setAttendance(a => ({ ...a, [s._id]: status }))} className={`btn btn-sm ${attendance[s._id] === status ? (status === 'Present' ? 'btn-success' : status === 'Absent' ? 'btn-danger' : 'btn-outline') : 'btn-outline'}`}>
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
        }

        <button className="btn btn-primary btn-lg" onClick={save} disabled={saving} style={{ width: '100%', marginTop: 20 }}>
          {saving ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '💾 Save Attendance'}
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// CONTENT
// ──────────────────────────────────────────────────────────
export function EducatorContent() {
  const [content, setContent] = useState([]);
  const [activeTab, setActiveTab] = useState('note');
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({});
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const typeConfig = { note: '📄', assignment: '📝', test: '📋', lecture: '🎥' };

  const load = async (type) => {
    setLoading(true);
    api.get(`/content/educator?type=${type}`).then(r => setContent(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(activeTab); }, [activeTab]);

  const upload = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('type', activeTab);
      Object.keys(form).forEach(k => fd.append(k, form[k]));
      if (file) fd.append('file', file);
      await api.post('/content', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Content uploaded!');
      setModal(false);
      setForm({});
      setFile(null);
      load(activeTab);
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>Content Manager</h1>
        <button className="btn btn-primary" onClick={() => setModal(true)}>+ Upload {typeConfig[activeTab]}</button>
      </div>

      <div className="tabs" style={{ maxWidth: 480, marginBottom: 24 }}>
        {Object.entries(typeConfig).map(([k, ic]) => (
          <button key={k} className={`tab ${activeTab === k ? 'active' : ''}`} onClick={() => setActiveTab(k)}>{ic} {k.charAt(0).toUpperCase() + k.slice(1)}s</button>
        ))}
      </div>

      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : content.length === 0 ? <div className="empty-state"><div className="icon">{typeConfig[activeTab]}</div><p>No content uploaded yet</p></div>
          : <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {content.map(item => (
                <div key={item._id} className="card" style={{ padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 24 }}>{typeConfig[item.type]}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 15 }}>{item.title}</div>
                    {item.description && <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 3 }}>{item.description}</div>}
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
                      {new Date(item.createdAt).toLocaleDateString()}
                      {item.submissions?.length > 0 && <span style={{ marginLeft: 8, color: 'var(--accent)' }}>· {item.submissions.length} submissions</span>}
                    </div>
                  </div>
                  {item.fileUrl && <a href={`http://localhost:5000${item.fileUrl}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">⬇️ View</a>}
                </div>
              ))}
            </div>
      }

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Upload {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <form onSubmit={upload}>
              <div className="form-group"><label>Title</label><input className="form-control" required placeholder="Content title" value={form.title || ''} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
              <div className="form-group"><label>Description</label><textarea className="form-control" rows={2} placeholder="Optional description" value={form.description || ''} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
              {activeTab === 'assignment' && (
                <div className="grid-2">
                  <div className="form-group"><label>Due Date</label><input type="date" className="form-control" value={form.dueDate || ''} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} /></div>
                  <div className="form-group"><label>Max Marks</label><input type="number" className="form-control" placeholder="100" value={form.maxMarks || ''} onChange={e => setForm(f => ({ ...f, maxMarks: e.target.value }))} /></div>
                </div>
              )}
              <div className="form-group"><label>File (Optional)</label><input type="file" className="form-control" onChange={e => setFile(e.target.files[0])} /></div>
              <button className="btn btn-primary btn-lg" type="submit" disabled={uploading} style={{ width: '100%' }}>
                {uploading ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '📤 Upload'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// QUIZ
// ──────────────────────────────────────────────────────────
export function EducatorQuiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', subject: '', timeLimit: 30, questions: [] });
  const [qForm, setQForm] = useState({ question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 1 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/quiz/educator').then(r => setQuizzes(r.data)).finally(() => setLoading(false));
  }, []);

  const addQuestion = () => {
    if (!qForm.question || qForm.options.some(o => !o.trim())) { toast.error('Fill all question fields'); return; }
    setForm(f => ({ ...f, questions: [...f.questions, { ...qForm }] }));
    setQForm({ question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 1 });
  };

  const save = async () => {
    if (!form.title || form.questions.length === 0) { toast.error('Add title and at least 1 question'); return; }
    setSaving(true);
    try {
      await api.post('/quiz', form);
      toast.success('Quiz created!');
      setModal(false);
      setForm({ title: '', subject: '', timeLimit: 30, questions: [] });
      const r = await api.get('/quiz/educator');
      setQuizzes(r.data);
    } catch { toast.error('Failed to create quiz'); }
    finally { setSaving(false); }
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>Quiz Generator</h1>
        <button className="btn btn-primary" onClick={() => setModal(true)}>+ Create Quiz</button>
      </div>

      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : quizzes.length === 0 ? <div className="empty-state"><div className="icon">🧠</div><p>No quizzes created yet</p></div>
          : <div className="grid-2">
              {quizzes.map(q => (
                <div key={q._id} className="card" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontSize: 28 }}>🧠</span>
                    {q.subject && <span className="badge badge-primary">{q.subject}</span>}
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, marginBottom: 6 }}>{q.title}</h3>
                  <p style={{ color: 'var(--text2)', fontSize: 13 }}>{q.questions?.length} questions · {q.timeLimit} min</p>
                  <p style={{ color: 'var(--text3)', fontSize: 12, marginTop: 6 }}>{q.attempts?.length || 0} attempts</p>
                </div>
              ))}
            </div>
      }

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal-box" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Create Quiz</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <div className="grid-2">
              <div className="form-group"><label>Quiz Title</label><input className="form-control" placeholder="e.g. Chapter 5 Test" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
              <div className="form-group"><label>Subject</label><input className="form-control" placeholder="e.g. Maths" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} /></div>
            </div>
            <div className="form-group"><label>Time Limit (minutes)</label><input type="number" className="form-control" value={form.timeLimit} onChange={e => setForm(f => ({ ...f, timeLimit: +e.target.value }))} /></div>

            <div style={{ background: 'var(--bg3)', borderRadius: 'var(--radius-sm)', padding: 16, marginBottom: 16 }}>
              <h4 style={{ fontFamily: 'Syne, sans-serif', marginBottom: 12 }}>Add Question</h4>
              <div className="form-group"><label>Question</label><input className="form-control" placeholder="Your question" value={qForm.question} onChange={e => setQForm(f => ({ ...f, question: e.target.value }))} /></div>
              {qForm.options.map((opt, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                  <input type="radio" name="correct" checked={qForm.correctAnswer === i} onChange={() => setQForm(f => ({ ...f, correctAnswer: i }))} style={{ accentColor: 'var(--primary)' }} />
                  <input className="form-control" placeholder={`Option ${i + 1}`} value={opt} onChange={e => { const opts = [...qForm.options]; opts[i] = e.target.value; setQForm(f => ({ ...f, options: opts })); }} />
                </div>
              ))}
              <button className="btn btn-outline btn-sm" onClick={addQuestion} style={{ marginTop: 4 }}>+ Add Question</button>
            </div>

            {form.questions.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8 }}>{form.questions.length} question(s) added</p>
                {form.questions.map((q, i) => <div key={i} style={{ fontSize: 13, padding: '6px 10px', background: 'var(--bg3)', borderRadius: 6, marginBottom: 4 }}>Q{i + 1}: {q.question}</div>)}
              </div>
            )}

            <button className="btn btn-primary btn-lg" onClick={save} disabled={saving} style={{ width: '100%' }}>
              {saving ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '🚀 Create Quiz'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// FEES
// ──────────────────────────────────────────────────────────
export function EducatorFees() {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    Promise.all([api.get('/fees/educator'), api.get('/educators/students/enrolled')])
      .then(([f, s]) => { setFees(f.data); setStudents(s.data); })
      .finally(() => setLoading(false));
  }, []);

  const createFee = async (e) => {
    e.preventDefault();
    try {
      await api.post('/fees', form);
      toast.success('Fee record created!');
      setModal(false);
      const r = await api.get('/fees/educator');
      setFees(r.data);
    } catch { toast.error('Failed to create fee'); }
  };

  const collected = fees.filter(f => f.status === 'paid').reduce((s, f) => s + f.amount, 0);
  const pending = fees.filter(f => f.status === 'pending').reduce((s, f) => s + f.amount, 0);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>Fee Management</h1>
        <button className="btn btn-primary" onClick={() => setModal(true)}>+ Add Fee Record</button>
      </div>
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Collected', value: `₹${collected}`, color: '#10B981' },
          { label: 'Pending', value: `₹${pending}`, color: '#F59E0B' },
          { label: 'Total Records', value: fees.length, color: '#818CF8' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: 28 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="table-wrapper">
        <table>
          <thead><tr><th>Student</th><th>Amount</th><th>Month</th><th>Status</th><th>Paid On</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}><div className="spinner" style={{ margin: 'auto' }} /></td></tr>
              : fees.map(f => (
                <tr key={f._id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="avatar" style={{ width: 28, height: 28, fontSize: 12 }}>{f.student?.name?.charAt(0)}</div>
                    {f.student?.name}
                  </td>
                  <td style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>₹{f.amount}</td>
                  <td>{f.month}</td>
                  <td><span className={`badge badge-${f.status === 'paid' ? 'success' : f.status === 'overdue' ? 'danger' : 'warning'}`}>{f.status}</span></td>
                  <td style={{ color: 'var(--text3)', fontSize: 12 }}>{f.paidAt ? new Date(f.paidAt).toLocaleDateString() : '—'}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Create Fee Record</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <form onSubmit={createFee}>
              <div className="form-group">
                <label>Student</label>
                <select className="form-control" required value={form.studentId || ''} onChange={e => setForm(f => ({ ...f, studentId: e.target.value }))}>
                  <option value="">Select student</option>
                  {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                </select>
              </div>
              <div className="grid-2">
                <div className="form-group"><label>Amount (₹)</label><input type="number" className="form-control" required placeholder="e.g. 2000" value={form.amount || ''} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} /></div>
                <div className="form-group"><label>Month</label><input type="month" className="form-control" required value={form.month || ''} onChange={e => setForm(f => ({ ...f, month: e.target.value }))} /></div>
              </div>
              <button className="btn btn-primary btn-lg" type="submit" style={{ width: '100%' }}>Create</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// ANNOUNCE
// ──────────────────────────────────────────────────────────
export function EducatorNotifications() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ title: '', message: '', type: 'announcement' });
  const [sending, setSending] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);

  useEffect(() => {
    api.get('/educators/students/enrolled').then(r => setStudents(r.data));
  }, []);

  const send = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/notifications', { ...form, recipientIds: selectedStudents.length > 0 ? selectedStudents : students.map(s => s._id) });
      toast.success('Announcement sent!');
      setForm({ title: '', message: '', type: 'announcement' });
      setSelectedStudents([]);
    } catch { toast.error('Failed to send'); }
    finally { setSending(false); }
  };

  const toggleStudent = (id) => setSelectedStudents(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div style={{ padding: 32, maxWidth: 700 }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Send Announcement</h1>
      <div className="card" style={{ padding: 28 }}>
        <form onSubmit={send}>
          <div className="form-group">
            <label>Type</label>
            <select className="form-control" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              <option value="announcement">📢 Announcement</option>
              <option value="reminder">⏰ Reminder</option>
              <option value="fee">💳 Fee Notice</option>
              <option value="general">🔔 General</option>
            </select>
          </div>
          <div className="form-group"><label>Title</label><input className="form-control" required placeholder="Notification title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
          <div className="form-group"><label>Message</label><textarea className="form-control" required rows={4} placeholder="Your message..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} /></div>

          <div className="form-group">
            <label>Recipients (leave empty for all)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              {students.map(s => (
                <button key={s._id} type="button" onClick={() => toggleStudent(s._id)}
                  className={`btn btn-sm ${selectedStudents.includes(s._id) ? 'btn-primary' : 'btn-outline'}`}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <button className="btn btn-primary btn-lg" type="submit" disabled={sending} style={{ width: '100%' }}>
            {sending ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '📢 Send Announcement'}
          </button>
        </form>
      </div>
    </div>
  );
}
