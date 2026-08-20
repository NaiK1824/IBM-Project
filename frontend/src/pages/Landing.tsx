import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Shield, DollarSign, FileText, BarChart2, Globe } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f2d5c 0%, #0d7490 50%, #1a4080 100%)' }}>
      {/* Hero */}
      <div style={{ padding: '60px 20px 40px', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '3rem', marginBottom: 16 }}>🌟</div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 800, marginBottom: 12, lineHeight: 1.2 }}>
          Migrant Mitra AI
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: 560, margin: '0 auto 12px' }}>
          Smart Migrant Labor Welfare & Skill Mapping Platform
        </p>
        <p style={{ fontSize: '0.95rem', opacity: 0.75, maxWidth: 680, margin: '0 auto 32px' }}>
          AI-powered platform for interstate migrant workers in Gujarat. Discover welfare schemes, check fair wages, report unsafe conditions, and access support — in your language.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="btn btn-orange btn-lg"
            onClick={() => navigate('/login')}
            style={{ fontSize: '1.05rem', padding: '14px 36px' }}
          >
            🚀 Get Started
          </button>
          <button
            className="btn"
            onClick={() => navigate('/login')}
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white', borderColor: 'rgba(255,255,255,0.4)', border: '1.5px solid', padding: '14px 28px' }}
          >
            👁️ View Demo
          </button>
        </div>
        <p style={{ marginTop: 20, fontSize: '0.8rem', opacity: 0.6 }}>
          Available in: English • हिंदी • ગુજરાતી • Hinglish
        </p>
      </div>

      {/* Features */}
      <div style={{ background: 'rgba(255,255,255,0.06)', padding: '40px 20px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ color: 'white', textAlign: 'center', fontSize: '1.4rem', marginBottom: 28, fontWeight: 700 }}>
            What This Platform Does For You
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { icon: '🗺️', title: 'Skill & Location Mapping', desc: 'Register your skills, location and work history. Get matched to job opportunities and support services.' },
              { icon: '📋', title: 'Welfare Scheme Finder', desc: 'Discover e-Shram, BOCW, Ayushman Bharat and more schemes you are eligible for — with step-by-step guidance.' },
              { icon: '💰', title: 'Wage Fairness Check', desc: 'Compare your wages with fair market rates. Identify potential exploitation and get guidance on your rights.' },
              { icon: '🛡️', title: 'Safe Grievance Reporting', desc: 'Report unsafe conditions, unpaid wages, and harassment. Anonymous reporting available. Track your case.' },
              { icon: '📊', title: 'Government Dashboard', desc: 'Labor officers can monitor workers, wages, and complaints district-wise with AI-powered insights.' },
              { icon: '🤖', title: 'AI Assistance (Granite)', desc: 'IBM Granite LLM provides personalized guidance, classifies grievances, and answers welfare questions.' },
            ].map(f => (
              <div key={f.title} style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 24, backdropFilter: 'blur(10px)' }}>
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ color: 'white', fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sectors served */}
      <div style={{ padding: '40px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ color: 'white', textAlign: 'center', fontSize: '1.2rem', fontWeight: 700, marginBottom: 20 }}>
          Serving Workers In
        </h2>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['🏗️ Construction', '🧵 Textile', '💎 Diamond Polishing', '🏭 Factory', '🏠 Domestic Work'].map(s => (
            <span key={s} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', borderRadius: 20, padding: '8px 18px', fontSize: '0.9rem', fontWeight: 600 }}>
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '28px 20px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, textAlign: 'center' }}>
          {[
            { value: '30+', label: 'Workers Registered' },
            { value: '8', label: 'Welfare Schemes' },
            { value: '5', label: 'Districts Covered' },
            { value: '24/7', label: 'AI Support' }
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#7dd3fc' }}>{s.value}</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency banner */}
      <div style={{ background: '#dc2626', color: 'white', textAlign: 'center', padding: '14px 20px', fontSize: '0.88rem' }}>
        🚨 <strong>For immediate danger:</strong> Contact emergency services or Labour Helpline: <strong>1800-11-6666</strong> (Toll Free)
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <button
          className="btn btn-orange btn-lg"
          onClick={() => navigate('/login')}
        >
          Start Now — Free & Confidential
        </button>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: 12, fontSize: '0.82rem' }}>
          Prototype demo • IBM watsonx.ai powered • Social Governance Domain
        </p>
      </div>
    </div>
  );
}
