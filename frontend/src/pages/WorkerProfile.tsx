import React, { useState } from 'react';
import { workersAPI } from '../services/api';
import { SECTORS, DISTRICTS, HOME_STATES, AGE_GROUPS, LANGUAGES } from '../types';
import toast from 'react-hot-toast';
import { Mic, CheckCircle, User, AlertCircle } from 'lucide-react';

const defaultForm = {
  name: '', mobile: '', age: '25', ageGroup: '25-35', gender: 'Male',
  homeState: 'Uttar Pradesh', language: 'Hindi',
  currentDistrict: 'Surat', currentCity: 'Surat', sector: 'Construction',
  skillsRaw: '', experience: '2 years', dailyWage: '400', monthlyWage: '10000',
  employerName: '', hasDocuments: false, seekingJob: false, consentGiven: false
};

export default function WorkerProfile() {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
  const [registeredId, setRegisteredId] = useState('');

  const update = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consentGiven) { toast.error('Please give your consent to proceed.'); return; }
    if (!form.name.trim()) { toast.error('Please enter your name.'); return; }
    setLoading(true);
    try {
      const res = await workersAPI.register(form) as any;
      setAiResult(res?.data?.aiSkills);
      setRegisteredId(res?.data?.id || 'WRK-NEW');
      setSubmitted(true);
      toast.success('Registration successful! Your worker ID: ' + res?.data?.id);
    } catch (err: any) {
      toast.error(err?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', padding: 40 }}>
          <CheckCircle size={56} color="var(--green)" style={{ marginBottom: 16 }} />
          <h2 style={{ color: 'var(--navy)', marginBottom: 8 }}>Registration Successful! 🎉</h2>
          <p style={{ color: 'var(--gray-600)', marginBottom: 16 }}>Your Worker ID: <strong style={{ color: 'var(--teal)' }}>{registeredId}</strong></p>

          {aiResult && (
            <div className="ai-result-box" style={{ textAlign: 'left', marginBottom: 20 }}>
              <div className="ai-label">🤖 AI Skill Analysis (IBM Granite)</div>
              <div style={{ marginBottom: 10 }}>
                <strong>Identified Skills:</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  {aiResult.skills?.map((s: string) => (
                    <span key={s} className="badge badge-teal">{s}</span>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 10 }}>
                <strong>Suggested Job Roles:</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  {aiResult.suggestedRoles?.map((r: string) => (
                    <span key={r} className="badge badge-blue">{r}</span>
                  ))}
                </div>
              </div>
              {aiResult.summary && <p style={{ fontSize: '0.85rem', color: 'var(--gray-700)', marginTop: 8 }}>{aiResult.summary}</p>}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-teal" onClick={() => { setSubmitted(false); setForm(defaultForm); }}>Register Another Worker</button>
            <a href="/welfare" className="btn btn-primary">Check Welfare Schemes →</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>👤 Worker Profile & Skill Registration</h1>
        <p>Register your details to access welfare schemes, job opportunities, and government support.</p>
      </div>

      {/* Consent */}
      <div className="consent-box" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <input type="checkbox" id="consent" checked={form.consentGiven} onChange={e => update('consentGiven', e.target.checked)} style={{ marginTop: 4, flexShrink: 0 }} />
          <label htmlFor="consent" style={{ fontSize: '0.88rem', color: 'var(--gray-700)', lineHeight: 1.6 }}>
            <strong>Data Consent:</strong> I agree that my information will be securely stored and used only for welfare scheme assistance, job matching, and safety support. My exact location, phone number, and identity details will not be shared publicly. This data will be anonymized for analytics.
          </label>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>📋 Personal Information</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label required">Full Name</label>
              <div className="input-with-voice">
                <input className="form-control" value={form.name} onChange={e => update('name', e.target.value)} placeholder="e.g. Ramesh Kumar" required />
                <button type="button" className="voice-btn" title="Voice input (placeholder)"><Mic size={16} /></button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <input className="form-control" value={form.mobile} onChange={e => update('mobile', e.target.value)} placeholder="10-digit mobile number" />
              <div className="form-hint">Will be stored securely — not shared publicly</div>
            </div>
          </div>
          <div className="form-grid-3">
            <div className="form-group">
              <label className="form-label">Age</label>
              <input type="number" className="form-control" value={form.age} onChange={e => update('age', e.target.value)} min="16" max="65" />
            </div>
            <div className="form-group">
              <label className="form-label">Age Group</label>
              <select className="form-control" value={form.ageGroup} onChange={e => update('ageGroup', e.target.value)}>
                {AGE_GROUPS.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select className="form-control" value={form.gender} onChange={e => update('gender', e.target.value)}>
                {['Male', 'Female', 'Other'].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label required">Home State</label>
              <select className="form-control" value={form.homeState} onChange={e => update('homeState', e.target.value)}>
                {HOME_STATES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Language</label>
              <select className="form-control" value={form.language} onChange={e => update('language', e.target.value)}>
                {LANGUAGES.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>📍 Work Location (Gujarat)</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label required">Current District</label>
              <select className="form-control" value={form.currentDistrict} onChange={e => update('currentDistrict', e.target.value)}>
                {DISTRICTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Current City/Area</label>
              <input className="form-control" value={form.currentCity} onChange={e => update('currentCity', e.target.value)} placeholder="e.g. Surat City, Katargam" />
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>💼 Work & Skills</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label required">Work Sector</label>
              <select className="form-control" value={form.sector} onChange={e => update('sector', e.target.value)}>
                {SECTORS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Experience</label>
              <input className="form-control" value={form.experience} onChange={e => update('experience', e.target.value)} placeholder="e.g. 3 years, 6 months" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label required">Skills & Experience (in your own words)</label>
            <div className="input-with-voice" style={{ position: 'relative' }}>
              <textarea
                className="form-control"
                value={form.skillsRaw}
                onChange={e => update('skillsRaw', e.target.value)}
                placeholder="Example: I do diamond cutting and polishing work for 4 years. I also know quality checking. Before that I worked in textile factory in Surat."
                rows={4}
              />
              <button type="button" className="voice-btn" style={{ position: 'absolute', bottom: 10, right: 10, top: 'auto', transform: 'none' }} title="Voice input (placeholder)">
                <Mic size={16} />
              </button>
            </div>
            <div className="form-hint">
              🤖 IBM Granite AI will automatically extract and normalize your skills from this text.
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Daily Wage (₹)</label>
              <input type="number" className="form-control" value={form.dailyWage} onChange={e => update('dailyWage', e.target.value)} placeholder="400" />
            </div>
            <div className="form-group">
              <label className="form-label">Monthly Wage (₹)</label>
              <input type="number" className="form-control" value={form.monthlyWage} onChange={e => update('monthlyWage', e.target.value)} placeholder="10000" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Current Employer / Contractor Name (optional)</label>
            <input className="form-control" value={form.employerName} onChange={e => update('employerName', e.target.value)} placeholder="Company or contractor name" />
          </div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 8 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
              <input type="checkbox" checked={form.hasDocuments} onChange={e => update('hasDocuments', e.target.checked)} />
              I have identity documents (Aadhaar, etc.)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
              <input type="checkbox" checked={form.seekingJob} onChange={e => update('seekingJob', e.target.checked)} />
              I am looking for employment opportunities
            </label>
          </div>
        </div>

        <div className="alert alert-info" style={{ marginBottom: 20 }}>
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>Your information is secure and confidential. Exact addresses and phone numbers are never shown publicly. AI skill extraction is for guidance only.</span>
        </div>

        <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
          {loading ? (<><span className="spinner" /> Processing with IBM Granite AI…</>) : '✅ Register & Analyze Skills'}
        </button>
      </form>
    </div>
  );
}
