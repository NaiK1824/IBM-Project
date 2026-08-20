import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { workersAPI } from '../services/api';
import { User, FileText, DollarSign, AlertTriangle, MapPin, Star, ChevronRight, CheckCircle, Clock } from 'lucide-react';

export default function WorkerDashboard() {
  const { user } = useApp();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workersAPI.getStats()
      .then((res: any) => setStats(res?.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const quickActions = [
    { to: '/worker/profile', icon: '👤', label: 'Update My Profile', desc: 'Skills, location, wage', color: 'var(--teal)' },
    { to: '/welfare', icon: '📋', label: 'Find Welfare Schemes', desc: 'e-Shram, BOCW, health', color: 'var(--navy)' },
    { to: '/wages', icon: '💰', label: 'Check My Wages', desc: 'Compare with fair rates', color: 'var(--orange)' },
    { to: '/grievance', icon: '🛡️', label: 'Report an Issue', desc: 'Safe & anonymous option', color: '#7c3aed' },
    { to: '/grievance/track', icon: '📍', label: 'Track My Complaint', desc: 'Check status by ticket', color: '#059669' },
    { to: '/help', icon: '❓', label: 'Help & Info', desc: 'Guides and helplines', color: '#d97706' },
  ];

  const importantInfo = [
    { icon: '⚠️', text: 'Emergency Labour Helpline: 1800-11-6666 (Free)', urgent: true },
    { icon: '📱', text: 'e-Shram Registration Helpline: 14434', urgent: false },
    { icon: '🏥', text: 'Ayushman Bharat Health Helpline: 14555', urgent: false },
    { icon: '🔑', text: 'All AI recommendations are guidance only — not legal advice', urgent: false },
  ];

  return (
    <div className="page-wrapper">
      {/* Welcome */}
      <div style={{
        background: 'linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        color: 'white',
        marginBottom: 24,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        flexWrap: 'wrap'
      }}>
        <div style={{ width: 56, height: 56, background: 'rgba(255,255,255,0.2)', borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>
          👷
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
            Namaste, {user?.name?.split(' ')[0]}! 🙏
          </h1>
          <p style={{ opacity: 0.85, fontSize: '0.95rem' }}>
            Welcome to Migrant Mitra AI. Your welfare and rights matter. We are here to help.
          </p>
        </div>
        <Link to="/worker/profile" className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', borderColor: 'rgba(255,255,255,0.4)', border: '1.5px solid', flexShrink: 0 }}>
          Complete Profile <ChevronRight size={14} />
        </Link>
      </div>

      {/* Quick actions */}
      <h2 className="section-title">🚀 Quick Actions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14, marginBottom: 28 }}>
        {quickActions.map(a => (
          <Link key={a.to} to={a.to} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ cursor: 'pointer', transition: 'all 0.2s', borderTop: `3px solid ${a.color}` }}>
              <div style={{ fontSize: '2rem', marginBottom: 10 }}>{a.icon}</div>
              <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem', marginBottom: 4 }}>{a.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{a.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Platform stats */}
      {!loading && stats && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <div className="card-title">📊 Platform Overview</div>
            <span className="badge badge-teal">Live Data</span>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👷</div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Workers Registered</div>
            </div>
            <div className="stat-card green">
              <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--green)' }}>📋</div>
              <div className="stat-value">8</div>
              <div className="stat-label">Welfare Schemes Available</div>
            </div>
            <div className="stat-card orange">
              <div className="stat-icon" style={{ background: 'var(--orange-bg)', color: 'var(--orange)' }}>💼</div>
              <div className="stat-value">{stats.seekingJob}</div>
              <div className="stat-label">Workers Seeking Jobs</div>
            </div>
            <div className="stat-card navy">
              <div className="stat-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>📄</div>
              <div className="stat-value">{stats.withDocuments}</div>
              <div className="stat-label">Have Identity Documents</div>
            </div>
          </div>
        </div>
      )}

      {/* Important info */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">📢 Important Information</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {importantInfo.map((info, i) => (
            <div key={i} className={`alert ${info.urgent ? 'alert-error' : 'alert-info'}`}>
              <span style={{ fontSize: '1.1rem' }}>{info.icon}</span>
              <span>{info.text}</span>
            </div>
          ))}
        </div>
        <p className="disclaimer">
          This platform provides AI-assisted guidance only. All recommendations are subject to official government verification.
        </p>
      </div>
    </div>
  );
}
