import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const typeConfig = {
  note: { icon: '📄', label: 'Notes', color: '#818CF8' },
  assignment: { icon: '📝', label: 'Assignments', color: '#F59E0B' },
  test: { icon: '📋', label: 'Tests', color: '#EF4444' },
  lecture: { icon: '🎥', label: 'Lectures', color: '#10B981' },
};

export default function StudentMaterials() {
  const [content, setContent] = useState([]);
  const [activeTab, setActiveTab] = useState('note');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(null);
  const [submitModal, setSubmitModal] = useState(null);
  const [submitFile, setSubmitFile] = useState(null);

  const load = async (type) => {
    setLoading(true);
    try {
      const res = await api.get(`/content/student?type=${type}`);
      setContent(res.data);
    } catch { toast.error('Failed to load content'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(activeTab); }, [activeTab]);

  const handleSubmit = async (contentId) => {
    if (!submitFile) { toast.error('Please select a file'); return; }
    setSubmitting(contentId);
    try {
      const fd = new FormData();
      fd.append('file', submitFile);
      await api.post(`/content/${contentId}/submit`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Assignment submitted!');
      setSubmitModal(null);
      setSubmitFile(null);
      load(activeTab);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally { setSubmitting(null); }
  };

  return (
    <div style={{ padding: 32, animation: 'fadeIn 0.4s ease' }}>
      <h1 style={{ fontSize: 26, fontFamily: 'Syne, sans-serif', marginBottom: 24 }}>Study Materials</h1>

      {/* Tabs */}
      <div className="tabs" style={{ maxWidth: 480 }}>
        {Object.entries(typeConfig).map(([key, cfg]) => (
          <button key={key} className={`tab ${activeTab === key ? 'active' : ''}`}
            onClick={() => setActiveTab(key)}>
            {cfg.icon} {cfg.label}
          </button>
        ))}
      </div>

      {loading
        ? <div className="page-loader"><div className="spinner" /></div>
        : content.length === 0
          ? <div className="empty-state"><div className="icon">{typeConfig[activeTab].icon}</div><p>No {typeConfig[activeTab].label.toLowerCase()} available yet</p></div>
          : <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {content.map(item => (
                <div key={item._id} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                    background: `${typeConfig[item.type]?.color || 'var(--primary)'}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22
                  }}>
                    {typeConfig[item.type]?.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{item.title}</div>
                    {item.description && <div style={{ fontSize: 13, color: 'var(--text2)' }}>{item.description}</div>}
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
                      By {item.educator?.name} · {new Date(item.createdAt).toLocaleDateString()}
                      {item.dueDate && <span style={{ color: 'var(--warning)', marginLeft: 8 }}>Due: {new Date(item.dueDate).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {item.fileUrl && (
                      <a href={`http://localhost:5000${item.fileUrl}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                        ⬇️ Download
                      </a>
                    )}
                    {item.type === 'assignment' && (
                      <button className="btn btn-primary btn-sm" onClick={() => setSubmitModal(item)}>
                        📤 Submit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
      }

      {/* Submit modal */}
      {submitModal && (
        <div className="modal-overlay" onClick={() => setSubmitModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Syne, sans-serif' }}>Submit Assignment</h3>
              <button className="modal-close" onClick={() => setSubmitModal(null)}>✕</button>
            </div>
            <p style={{ color: 'var(--text2)', marginBottom: 20, fontSize: 14 }}>{submitModal.title}</p>
            <div className="form-group">
              <label>Upload Your Work</label>
              <input type="file" className="form-control" onChange={e => setSubmitFile(e.target.files[0])} />
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}
              onClick={() => handleSubmit(submitModal._id)} disabled={!!submitting}>
              {submitting ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '📤 Submit Assignment'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
