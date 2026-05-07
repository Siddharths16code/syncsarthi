import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/notifications').then(r => setNotifications(r.data))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`).catch(() => {});
    setNotifications(n => n.map(x => x._id === id ? { ...x, read: true } : x));
  };

  const typeIcons = { announcement: '📢', reminder: '⏰', fee: '💳', general: '🔔' };

  return (
    <div style={{ padding: 32, maxWidth: 700 }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Notifications</h1>
      {loading ? <div className="page-loader"><div className="spinner" /></div>
        : notifications.length === 0
          ? <div className="empty-state"><div className="icon">🔔</div><p>No notifications yet</p></div>
          : <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {notifications.map(n => (
                <div key={n._id} className="card" style={{
                  padding: '16px 20px', display: 'flex', gap: 14, cursor: 'pointer',
                  opacity: n.readBy?.length ? 0.7 : 1, transition: 'all 0.2s',
                  borderLeft: `3px solid ${n.readBy?.length ? 'var(--border)' : 'var(--primary)'}`
                }} onClick={() => markRead(n._id)}>
                  <div style={{ fontSize: 24, flexShrink: 0 }}>{typeIcons[n.type] || '🔔'}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{n.title}</div>
                    <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.6 }}>{n.message}</p>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>
                      {n.sender?.name && `From: ${n.sender.name} · `}
                      {new Date(n.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  {!n.readBy?.length && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 8 }} />}
                </div>
              ))}
            </div>
      }
    </div>
  );
}
