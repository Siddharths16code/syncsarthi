import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

// ──────────────────────────────────────────────────────────
// HOME
// ──────────────────────────────────────────────────────────
export function ParentHome() {
  const { user } = useAuth();
  const [child, setChild] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/parents/child').then(r => setChild(r.data.child))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 32, animation: 'fadeIn 0.4s ease' }}>
      <h1 style={{ fontSize: 28, fontFamily: 'Syne, sans-serif', marginBottom: 6 }}>
        Welcome, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
      </h1>
      <p style={{ color: 'var(--text2)', marginBottom: 32, fontSize: 14 }}>Stay updated with your child's education</p>

      {loading ? (
        <div className="page-loader"><div className="spinner" /></div>
      ) : child ? (
        <>
          <div className="card" style={{ padding: 28, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
            <div className="avatar" style={{ width: 72, height: 72, fontSize: 28 }}>
              {child.profilePhoto
                ? <img src={`http://localhost:5000${child.profilePhoto}`} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                : child.name?.charAt(0)
              }
            </div>
            <div>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, marginBottom: 4 }}>{child.name}</h2>
              <p style={{ color: 'var(--text2)', fontSize: 13 }}>{child.email}</p>
              <p style={{ color: 'var(--text3)', fontSize: 12, marginTop: 2 }}>@{child.username}</p>
            </div>
          </div>
          <div className="grid-3">
            {[
              { icon: '✅', label: 'View Attendance', path: '/parent/dashboard/attendance', color: '#10B981' },
              { icon: '💳', label: 'Pay Fees', path: '/parent/dashboard/fees', color: '#F59E0B' },
              { icon: '🔔', label: 'Notifications', path: '/parent/dashboard/notifications', color: '#818CF8' },
            ].map((item, i) => (
              <a key={i} href={item.path} style={{
                background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 14,
                color: 'var(--text)', transition: 'all 0.2s ease', textDecoration: 'none'
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.boxShadow = `0 4px 20px ${item.color}30`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <span style={{ fontSize: 28 }}>{item.icon}</span>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>{item.label}</span>
              </a>
            ))}
          </div>
        </>
      ) : (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>👶</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, marginBottom: 8 }}>Link Your Child's Account</h3>
          <p style={{ color: 'var(--text2)', marginBottom: 24, fontSize: 14 }}>Connect to your child's SyncSarthi account to monitor their progress.</p>
          <a href="/parent/dashboard/child" className="btn btn-primary btn-lg">Link Child Account →</a>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// CHILD PROFILE
// ──────────────────────────────────────────────────────────
export function ParentChild() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [linking, setLinking] = useState(false);
  const [username, setUsername] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.get('/parents/child').then(r => setData(r.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const linkChild = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/parents/link-child', { childUsername: username });
      toast.success('Child linked successfully!');
      setLinking(false);
      setUsername('');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to link child');
    } finally { setSaving(false); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div style={{ padding: 32, maxWidth: 700 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>Child's Profile</h1>
        <button className="btn btn-primary" onClick={() => setLinking(true)}>
          {data ? '🔄 Re-link' : '🔗 Link Child'}
        </button>
      </div>

      {data ? (
        <>
          <div className="card" style={{ padding: 28, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
              <div className="avatar" style={{ width: 80, height: 80, fontSize: 32 }}>
                {data.child?.profilePhoto
                  ? <img src={`http://localhost:5000${data.child.profilePhoto}`} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                  : data.child?.name?.charAt(0)
                }
              </div>
              <div>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, marginBottom: 4 }}>{data.child?.name}</h2>
                <p style={{ color: 'var(--text2)', fontSize: 13 }}>{data.child?.email}</p>
                <div style={{ marginTop: 8 }}>
                  {data.profile?.currentClass && <span className="badge badge-info">{data.profile.currentClass}</span>}
                </div>
              </div>
            </div>
            <div className="grid-2" style={{ gap: 16 }}>
              {[
                ['School/College', data.profile?.schoolName],
                ['Last Marks', data.profile?.lastClassMarks ? `${data.profile.lastClassMarks}%` : null],
                ['Mobile', data.child?.mobile],
                ['Username', `@${data.child?.username}`],
              ].map(([label, val], i) => (
                <div key={i}>
                  <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
                  <div style={{ fontSize: 14, marginTop: 3, color: val ? 'var(--text)' : 'var(--text3)' }}>{val || '—'}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, marginBottom: 16 }}>
              Joined Educators ({data.profile?.joinedEducators?.length || 0})
            </h3>
            {data.profile?.joinedEducators?.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {data.profile.joinedEducators.map((e, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--bg3)', borderRadius: 8 }}>
                    <div className="avatar" style={{ width: 32, height: 32, fontSize: 13 }}>{e.name?.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{e.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text3)' }}>{e.email}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text3)', fontSize: 14 }}>No educators joined yet</p>
            )}
          </div>
        </>
      ) : (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>👶</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, marginBottom: 8 }}>No Child Linked</h3>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>Link your child's account to monitor their academic progress.</p>
          <button className="btn btn-primary btn-lg" onClick={() => setLinking(true)}>🔗 Link Child Account</button>
        </div>
      )}

      {linking && (
        <div className="modal-overlay" onClick={() => setLinking(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Link Child's Account</h3>
              <button className="modal-close" onClick={() => setLinking(false)}>✕</button>
            </div>
            <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
              Enter your child's SyncSarthi username to link their account and monitor their progress.
            </p>
            <form onSubmit={linkChild}>
              <div className="form-group">
                <label>Child's Username</label>
                <input className="form-control" placeholder="Enter username" value={username}
                  onChange={e => setUsername(e.target.value)} required />
              </div>
              <button className="btn btn-primary btn-lg" type="submit" disabled={saving} style={{ width: '100%' }}>
                {saving ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '🔗 Link Account'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// ATTENDANCE (parent view)
// ──────────────────────────────────────────────────────────
export function ParentAttendance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noChild, setNoChild] = useState(false);

  useEffect(() => {
    api.get('/parents/child/attendance')
      .then(r => setRecords(r.data))
      .catch(err => {
        if (err.response?.status === 404) setNoChild(true);
        else toast.error('Failed to load attendance');
      })
      .finally(() => setLoading(false));
  }, []);

  const present = records.filter(r => r.status === 'Present').length;
  const pct = records.length ? Math.round((present / records.length) * 100) : 0;

  if (noChild) return (
    <div style={{ padding: 32 }}>
      <div className="empty-state">
        <div className="icon">👶</div>
        <p>Please <a href="/parent/dashboard/child" style={{ color: 'var(--primary-light)' }}>link your child's account</a> first.</p>
      </div>
    </div>
  );

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Child's Attendance</h1>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Classes', value: records.length, color: '#818CF8' },
          { label: 'Present', value: present, color: '#10B981' },
          { label: 'Attendance %', value: `${pct}%`, color: pct >= 75 ? '#10B981' : '#EF4444' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{loading ? '...' : s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {!loading && records.length > 0 && (
        <div className="card" style={{ marginBottom: 24, padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
            <span>Overall Attendance</span>
            <span style={{ color: pct >= 75 ? 'var(--accent2)' : 'var(--danger)', fontWeight: 600 }}>{pct}%</span>
          </div>
          <div style={{ height: 8, background: 'var(--bg3)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: pct >= 75 ? 'var(--accent2)' : 'var(--danger)', borderRadius: 4, transition: 'width 1s ease' }} />
          </div>
          {pct < 75 && (
            <p style={{ color: 'var(--danger)', fontSize: 12, marginTop: 8 }}>
              ⚠️ Your child's attendance is below 75%. Please encourage regular attendance.
            </p>
          )}
        </div>
      )}

      <div className="table-wrapper">
        <table>
          <thead><tr><th>Date</th><th>Educator</th><th>Status</th></tr></thead>
          <tbody>
            {loading
              ? <tr><td colSpan={3} style={{ textAlign: 'center', padding: 24 }}><div className="spinner" style={{ margin: 'auto' }} /></td></tr>
              : records.length === 0
                ? <tr><td colSpan={3} style={{ textAlign: 'center', padding: 24, color: 'var(--text3)' }}>No records found</td></tr>
                : records.map(r => (
                  <tr key={r._id}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar" style={{ width: 26, height: 26, fontSize: 11 }}>{r.educator?.name?.charAt(0)}</div>
                      {r.educator?.name || '—'}
                    </td>
                    <td>
                      <span className={`badge badge-${r.status === 'Present' ? 'success' : r.status === 'Late' ? 'warning' : 'danger'}`}>{r.status}</span>
                    </td>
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
// FEES (parent view + pay)
// ──────────────────────────────────────────────────────────
export function ParentFees() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payModal, setPayModal] = useState(null);
  const [txnId, setTxnId] = useState('');
  const [noChild, setNoChild] = useState(false);

  const load = () => {
    api.get('/parents/child').then(async childRes => {
      const childId = childRes.data.child?._id;
      if (!childId) { setNoChild(true); return; }
      const feeRes = await api.get('/fees/student');
      setFees(feeRes.data);
    }).catch(err => {
      if (err.response?.status === 404) setNoChild(true);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handlePay = async () => {
    try {
      await api.put(`/fees/${payModal._id}/pay`, { transactionId: txnId });
      toast.success('Payment recorded!');
      setPayModal(null);
      setTxnId('');
      load();
    } catch { toast.error('Failed to record payment'); }
  };

  if (noChild) return (
    <div style={{ padding: 32 }}>
      <div className="empty-state">
        <div className="icon">👶</div>
        <p>Please <a href="/parent/dashboard/child" style={{ color: 'var(--primary-light)' }}>link your child's account</a> first.</p>
      </div>
    </div>
  );

  const pending = fees.filter(f => f.status === 'pending');
  const paid = fees.filter(f => f.status === 'paid');

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Child's Fees</h1>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Pending Fees', value: pending.length, color: '#F59E0B' },
          { label: 'Paid', value: paid.length, color: '#10B981' },
          { label: 'Amount Due', value: `₹${pending.reduce((s, f) => s + f.amount, 0)}`, color: '#EF4444' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: 26 }}>{loading ? '...' : s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : fees.length === 0
          ? <div className="empty-state"><div className="icon">💳</div><p>No fee records found</p></div>
          : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {fees.map(f => (
                <div key={f._id} className="card" style={{ padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18 }}>₹{f.amount}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 3 }}>
                      To: {f.educator?.name} · Month: {f.month}
                      {f.paidAt && <span style={{ marginLeft: 8 }}>· Paid on {new Date(f.paidAt).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <span className={`badge badge-${f.status === 'paid' ? 'success' : f.status === 'overdue' ? 'danger' : 'warning'}`}>
                    {f.status}
                  </span>
                  {f.status === 'pending' && (
                    <button className="btn btn-primary btn-sm" onClick={() => setPayModal(f)}>Pay Now</button>
                  )}
                </div>
              ))}
            </div>
          )
      }

      {payModal && (
        <div className="modal-overlay" onClick={() => setPayModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Pay ₹{payModal.amount}</h3>
              <button className="modal-close" onClick={() => setPayModal(null)}>✕</button>
            </div>
            <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 20 }}>
              Paying fee to <strong style={{ color: 'var(--text)' }}>{payModal.educator?.name}</strong> for {payModal.month}
            </p>
            <div style={{ textAlign: 'center', padding: '20px 0', marginBottom: 20 }}>
              <div style={{ width: 140, height: 140, background: 'var(--bg3)', borderRadius: 12, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'var(--text3)' }}>
                📱 UPI QR Code<br />(from educator)
              </div>
              <p style={{ fontSize: 12, color: 'var(--text2)' }}>Scan QR code and pay ₹{payModal.amount}</p>
            </div>
            <div className="form-group">
              <label>Transaction ID / UTR Number</label>
              <input className="form-control" placeholder="Enter transaction ID after payment" value={txnId} onChange={e => setTxnId(e.target.value)} />
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handlePay} disabled={!txnId}>
              ✅ Confirm Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
