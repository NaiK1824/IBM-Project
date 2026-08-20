import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, DEMO_USERS } from '../context/AppContext';
import type { UserRole } from '../types';
import { HardHat, Briefcase, Heart, Building2, ArrowRight } from 'lucide-react';

const ROLES: { role: UserRole; icon: string; label: string; desc: string; color: string; route: string }[] = [
  {
    role: 'worker', icon: '👷', label: 'Migrant Worker',
    desc: 'Register skills, find welfare schemes, check wages, report issues safely',
    color: 'var(--teal)', route: '/worker'
  },
  {
    role: 'officer', icon: '🏛️', label: 'Labour Officer / Govt Admin',
    desc: 'Monitor workers, manage grievances, view analytics and critical alerts',
    color: 'var(--navy)', route: '/admin'
  },
  {
    role: 'ngo', icon: '🤝', label: 'NGO / Helpdesk Volunteer',
    desc: 'Support workers with scheme enrollment, grievance filing and documentation',
    color: 'var(--orange)', route: '/worker'
  },
  {
    role: 'employer', icon: '🏭', label: 'Employer',
    desc: 'Submit wage reports, view compliance status and welfare guidelines',
    color: '#7c3aed', route: '/wages'
  }
];

export default function Login() {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<UserRole | null>(null);

  const handleLogin = (role: UserRole, route: string) => {
    setUser(DEMO_USERS[role]);
    navigate(route);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f5f3ff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ maxWidth: 700, width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>🌟</div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--navy)', marginBottom: 6 }}>
            Migrant Mitra AI
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Select your role to access the platform demo
          </p>
          <div style={{
            display: 'inline-block',
            background: '#fffbeb',
            border: '1px solid #fde68a',
            borderRadius: 8,
            padding: '6px 14px',
            fontSize: '0.8rem',
            color: '#92400e',
            marginTop: 10
          }}>
            🔓 Demo Mode — No real authentication required
          </div>
        </div>

        {/* Role cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {ROLES.map(r => (
            <button
              key={r.role}
              onClick={() => handleLogin(r.role, r.route)}
              style={{
                background: 'white',
                border: `2px solid ${selected === r.role ? r.color : 'var(--border)'}`,
                borderRadius: 12,
                padding: '20px 24px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: 'var(--shadow)',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = r.color)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = selected === r.role ? r.color : 'var(--border)')}
            >
              <div style={{ fontSize: '2rem', marginBottom: 10 }}>{r.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', marginBottom: 6 }}>{r.label}</div>
              <p style={{ fontSize: '0.84rem', color: 'var(--gray-600)', lineHeight: 1.5, marginBottom: 14 }}>{r.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: r.color, fontSize: '0.85rem', fontWeight: 600 }}>
                Demo Login <ArrowRight size={14} />
              </div>
            </button>
          ))}
        </div>

        {/* Demo credentials */}
        <div style={{ marginTop: 24, background: 'white', borderRadius: 12, padding: 20, border: '1px solid var(--border)' }}>
          <p style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 12, fontSize: '0.9rem' }}>👤 Demo Accounts</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {ROLES.map(r => (
              <div key={r.role} style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>
                <strong>{r.icon} {r.label.split('/')[0].trim()}</strong><br />
                <span style={{ color: 'var(--gray-500)' }}>{DEMO_USERS[r.role].name}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.78rem', color: 'var(--gray-500)' }}>
          This prototype supports welfare access and does not replace official government verification.
        </p>
      </div>
    </div>
  );
}
