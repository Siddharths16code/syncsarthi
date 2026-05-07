import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

export default function StudentProfile() {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);

  useEffect(() => {
    api.get(`/students/${user.id}`).then(r => {
      setProfile(r.data);
      setForm({
        bio: r.data.bio || '',
        currentClass: r.data.currentClass || '',
        schoolName: r.data.schoolName || '',
        address: r.data.address || ''
      });
    }).catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false));
  }, [user.id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach(k => fd.append(k, form[k]));
      if (photoFile) fd.append('profilePhoto', photoFile);
      const res = await api.put('/students/profile', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfile(p => ({ ...p, ...res.data.student }));
      toast.success('Profile updated!');
      setEditing(false);
      setPhotoFile(null);
    } catch (err) {
      toast.error('Failed to update profile');
    } finally { setSaving(false); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  const avatarSrc = user.profilePhoto;

  return (
    <div style={{ padding: 32, maxWidth: 800, animation: 'fadeIn 0.4s ease' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif' }}>My Profile</h1>
        <button className={`btn ${editing ? 'btn-outline' : 'btn-primary'}`} onClick={() => setEditing(!editing)}>
          {editing ? '✕ Cancel' : '✏️ Edit Profile'}
        </button>
      </div>

      {/* Profile card */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <div className="avatar avatar-xl" style={{ width: 90, height: 90 }}>
              {avatarSrc
                ? <img src={`http://localhost:5000${avatarSrc}`} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                : user.name?.charAt(0)
              }
            </div>
            {editing && (
              <label style={{
                position: 'absolute', bottom: 0, right: 0,
                background: 'var(--primary)', border: '2px solid var(--bg)',
                borderRadius: '50%', width: 28, height: 28,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: 13
              }}>
                📷
                <input type="file" accept="image/*" style={{ display: 'none' }}
                  onChange={e => setPhotoFile(e.target.files[0])} />
              </label>
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 22, fontFamily: 'Syne, sans-serif', marginBottom: 4 }}>{user.name}</h2>
            <div style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 8 }}>@{user.username} · {user.email}</div>
            <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{user.role}</span>
            {profile?.currentClass && <span className="badge badge-info" style={{ marginLeft: 8 }}>{profile.currentClass}</span>}
          </div>
        </div>

        {/* Bio */}
        <div style={{ marginTop: 24, borderTop: '1px solid var(--border)', paddingTop: 20 }}>
          <label style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1 }}>Bio</label>
          {editing
            ? <textarea className="form-control" style={{ marginTop: 8 }} rows={3}
                value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                placeholder="Tell educators about yourself..." />
            : <p style={{ marginTop: 8, color: 'var(--text2)', fontSize: 14, lineHeight: 1.7 }}>
                {profile?.bio || <span style={{ color: 'var(--text3)', fontStyle: 'italic' }}>No bio added yet</span>}
              </p>
          }
        </div>
      </div>

      {/* Details */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 16, fontFamily: 'Syne, sans-serif', marginBottom: 18 }}>Academic Details</h3>
        <div className="grid-2" style={{ gap: 20 }}>
          {[
            { label: 'Current Class', key: 'currentClass', val: profile?.currentClass },
            { label: 'School/College', key: 'schoolName', val: profile?.schoolName },
            { label: 'Father Name', key: null, val: profile?.fatherName },
            { label: 'Mother Name', key: null, val: profile?.motherName },
            { label: 'Last Marks', key: null, val: profile?.lastClassMarks ? `${profile.lastClassMarks}%` : null },
            { label: 'Mobile', key: null, val: user?.mobile },
          ].map((item, i) => (
            <div key={i}>
              <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{item.label}</div>
              {editing && item.key
                ? <input className="form-control" style={{ padding: '8px 12px', fontSize: 13 }}
                    value={form[item.key] || ''} onChange={e => setForm(f => ({ ...f, [item.key]: e.target.value }))} />
                : <div style={{ fontSize: 14, color: item.val ? 'var(--text)' : 'var(--text3)', fontStyle: item.val ? 'normal' : 'italic' }}>
                    {item.val || '—'}
                  </div>
              }
            </div>
          ))}
        </div>
      </div>

      {/* Joined educators */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 16, fontFamily: 'Syne, sans-serif', marginBottom: 16 }}>Joined Educators ({profile?.joinedEducators?.length || 0})</h3>
        {profile?.joinedEducators?.length > 0
          ? <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {profile.joinedEducators.map((e, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: 'var(--bg3)', borderRadius: 8 }}>
                  <div className="avatar" style={{ width: 30, height: 30, fontSize: 12 }}>{e.name?.charAt(0)}</div>
                  <span style={{ fontSize: 13 }}>{e.name}</span>
                </div>
              ))}
            </div>
          : <div className="empty-state" style={{ padding: '20px 0' }}>
              <p>No educators joined yet. <a href="/student/dashboard/find-educators" style={{ color: 'var(--primary-light)' }}>Find one →</a></p>
            </div>
        }
      </div>

      {editing && (
        <button className="btn btn-primary btn-lg" onClick={handleSave} disabled={saving} style={{ width: '100%' }}>
          {saving ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '💾 Save Changes'}
        </button>
      )}
    </div>
  );
}
