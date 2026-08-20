import React, { useState } from 'react';
import { schemesAPI } from '../services/api';
import { SECTORS, DISTRICTS, HOME_STATES, AGE_GROUPS } from '../types';
import toast from 'react-hot-toast';
import { CheckCircle, AlertCircle, XCircle, FileText, Phone, ChevronDown, ChevronUp } from 'lucide-react';

interface EligibilityProfile {
  age: string; ageGroup: string; gender: string;
  sector: string; homeState: string; currentDistrict: string;
  monthlyWage: string; hasDocuments: boolean;
}

const defaultProfile: EligibilityProfile = {
  age: '28', ageGroup: '25-35', gender: 'Male',
  sector: 'Construction', homeState: 'Uttar Pradesh', currentDistrict: 'Surat',
  monthlyWage: '10000', hasDocuments: true
};

function SchemeCard({ item, type }: { item: any; type: 'eligible' | 'possible' | 'not' }) {
  const [expanded, setExpanded] = useState(false);
  const scheme = item.scheme;
  if (!scheme) return null;

  const colors = {
    eligible: { border: 'var(--green)', badge: 'badge-green', icon: <CheckCircle size={16} />, label: '✅ Eligible' },
    possible: { border: 'var(--yellow)', badge: 'badge-yellow', icon: <AlertCircle size={16} />, label: '⚠️ Possibly Eligible' },
    not: { border: 'var(--gray-300)', badge: 'badge-gray', icon: <XCircle size={16} />, label: '❌ Not Eligible' }
  }[type];

  return (
    <div className="card" style={{ borderLeft: `4px solid ${colors.border}`, marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <span className={`badge ${colors.badge}`}>{colors.label}</span>
            {scheme.priority === 'High' && <span className="badge badge-orange">High Priority</span>}
            <span className="badge badge-gray">{scheme.category}</span>
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{scheme.name}</h3>
          {scheme.nameHindi && <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>{scheme.nameHindi}</p>}
          <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', marginTop: 6 }}>{item.reason}</p>
        </div>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)', flexShrink: 0 }}>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {expanded && (
        <div style={{ marginTop: 14, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
          <p style={{ fontSize: '0.88rem', color: 'var(--gray-700)', marginBottom: 12 }}>{scheme.description}</p>
          <div className="form-row" style={{ gap: 20 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--navy)', marginBottom: 6 }}>Benefits</div>
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {scheme.benefits?.map((b: string) => <li key={b} style={{ fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: 4 }}>{b}</li>)}
              </ul>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--navy)', marginBottom: 6 }}>Documents Needed</div>
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {scheme.documents?.map((d: string) => <li key={d} style={{ fontSize: '0.83rem', color: 'var(--gray-700)', marginBottom: 4 }}>📄 {d}</li>)}
              </ul>
            </div>
          </div>
          <div className="alert alert-info" style={{ marginTop: 14 }}>
            <FileText size={16} style={{ flexShrink: 0 }} />
            <div>
              <strong>Next Steps:</strong> {scheme.nextSteps}<br />
              <strong style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <Phone size={12} /> {scheme.contactInfo}
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WelfareEligibility() {
  const [profile, setProfile] = useState<EligibilityProfile>(defaultProfile);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');

  const update = (k: string, v: any) => setProfile(p => ({ ...p, [k]: v }));

  const checkEligibility = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await schemesAPI.checkEligibility({
        ...profile,
        age: parseInt(profile.age),
        monthlyWage: parseInt(profile.monthlyWage)
      }) as any;
      setResult(res?.data);
      toast.success('Eligibility check complete!');
    } catch {
      toast.error('Failed to check eligibility. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const langLabel: Record<string, string> = {
    en: 'Welfare Scheme Eligibility Checker',
    hi: 'कल्याण योजना पात्रता जांच',
    gu: 'કલ્યાણ યોજના પાત્રતા તપાસ',
    hinglish: 'Welfare Scheme Check Karo'
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1>📋 {langLabel[language] || langLabel.en}</h1>
            <p>Find government welfare schemes you are eligible for — with step-by-step guidance.</p>
          </div>
          <select value={language} onChange={e => setLanguage(e.target.value)} className="form-control" style={{ width: 140 }}>
            <option value="en">🌐 English</option>
            <option value="hi">हिंदी Hindi</option>
            <option value="gu">ગુજ Gujarati</option>
            <option value="hinglish">Hin Hinglish</option>
          </select>
        </div>
      </div>

      <div className="alert alert-warning" style={{ marginBottom: 20 }}>
        <AlertCircle size={18} style={{ flexShrink: 0 }} />
        <span><strong>Disclaimer:</strong> Eligibility shown is guidance only. Final approval depends on official government verification.</span>
      </div>

      <div className="two-col" style={{ alignItems: 'start' }}>
        {/* Form */}
        <form onSubmit={checkEligibility}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>👤 Enter Your Profile Details</div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" className="form-control" value={profile.age} onChange={e => update('age', e.target.value)} min="14" max="70" />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-control" value={profile.gender} onChange={e => update('gender', e.target.value)}>
                  {['Male', 'Female', 'Other'].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Work Sector</label>
                <select className="form-control" value={profile.sector} onChange={e => update('sector', e.target.value)}>
                  {SECTORS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Current District</label>
                <select className="form-control" value={profile.currentDistrict} onChange={e => update('currentDistrict', e.target.value)}>
                  {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Home State</label>
                <select className="form-control" value={profile.homeState} onChange={e => update('homeState', e.target.value)}>
                  {HOME_STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Monthly Wage (₹)</label>
                <input type="number" className="form-control" value={profile.monthlyWage} onChange={e => update('monthlyWage', e.target.value)} placeholder="10000" />
              </div>
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
                <input type="checkbox" checked={profile.hasDocuments} onChange={e => update('hasDocuments', e.target.checked)} />
                I have identity documents (Aadhaar Card, Bank Account)
              </label>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: 8 }}>
              {loading ? <><span className="spinner" /> Checking with AI…</> : '🤖 Check My Eligibility (AI-powered)'}
            </button>
          </div>
        </form>

        {/* Result */}
        <div>
          {!result && (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>📋</div>
              <h3 style={{ color: 'var(--navy)', marginBottom: 8 }}>AI Eligibility Checker</h3>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>Fill in your profile details and click "Check My Eligibility" to discover which government welfare schemes you qualify for.</p>
              <div className="ai-chip" style={{ margin: '12px auto 0', display: 'inline-flex' }}>🤖 Powered by IBM Granite</div>
            </div>
          )}

          {result && (
            <div>
              {/* Summary */}
              <div className="ai-result-box" style={{ marginBottom: 16 }}>
                <div className="ai-label">🤖 IBM Granite AI Analysis</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)', marginBottom: 12 }}>{result.summary}</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <span className="badge badge-green">✅ {result.eligible?.length || 0} Eligible</span>
                  <span className="badge badge-yellow">⚠️ {result.possiblyEligible?.length || 0} Possibly Eligible</span>
                  <span className="badge badge-gray">❌ {result.notEligible?.length || 0} Not Eligible</span>
                </div>
              </div>

              {/* Eligible */}
              {result.eligible?.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <h3 style={{ color: 'var(--green)', fontWeight: 700, marginBottom: 10, fontSize: '1rem' }}>✅ You Are Eligible</h3>
                  {result.eligible.map((item: any) => <SchemeCard key={item.schemeId} item={item} type="eligible" />)}
                </div>
              )}

              {/* Possibly eligible */}
              {result.possiblyEligible?.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <h3 style={{ color: 'var(--yellow)', fontWeight: 700, marginBottom: 10, fontSize: '1rem' }}>⚠️ Possibly Eligible</h3>
                  {result.possiblyEligible.map((item: any) => <SchemeCard key={item.schemeId} item={item} type="possible" />)}
                </div>
              )}

              {/* Not eligible */}
              {result.notEligible?.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <h3 style={{ color: 'var(--gray-500)', fontWeight: 700, marginBottom: 10, fontSize: '1rem' }}>❌ Not Eligible At This Time</h3>
                  {result.notEligible.map((item: any) => <SchemeCard key={item.schemeId} item={item} type="not" />)}
                </div>
              )}

              <p className="disclaimer">{result.disclaimer}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
