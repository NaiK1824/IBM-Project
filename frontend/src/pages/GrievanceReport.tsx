import React, { useState } from 'react';
import { grievancesAPI } from '../services/api';
import { SECTORS, DISTRICTS, GRIEVANCE_CATEGORIES, URGENCY_LEVELS } from '../types';
import toast from 'react-hot-toast';
import { Shield, Eye, EyeOff, Mic, CheckCircle, AlertTriangle, Phone } from 'lucide-react';

const defaultForm = {
  category: 'Unsafe workplace', description: '', district: 'Surat', sector: 'Construction',
  employerName: '', urgency: 'Medium', preferredContact: 'Phone',
  isAnonymous: false, photoAttached: false, workerName: '', consentGiven: false
};

const STEP_LABELS = ['Submitted', 'Under Review', 'Assigned', 'Resolved'];

export default function GrievanceReport() {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<any>(null);

  const update = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description.trim()) { toast.error('Please describe the issue.'); return; }
    if (!form.consentGiven && !form.isAnonymous) { toast.error('Please confirm your consent to submit.'); return; }
    setLoading(true);
    try {
      const res = await grievancesAPI.submit({
        ...form,
        workerName: form.isAnonymous ? 'Anonymous' : (form.workerName || 'Not provided')
      }) as any;
      setResult(res?.data);
      setSubmitted(true);
      toast.success(`Complaint submitted! Ticket ID: ${res?.data?.ticketId}`);
    } catch {
      toast.error('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted && result) {
    const ai = result.aiClassification;
    const urgencyColor = { Low: 'var(--green)', Medium: 'var(--yellow)', High: 'var(--orange)', Critical: 'var(--red)' };
    return (
      <div className="page-wrapper">
        <div className="card" style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <CheckCircle size={56} color="var(--green)" style={{ marginBottom: 12 }} />
            <h2 style={{ color: 'var(--navy)', marginBottom: 6 }}>Complaint Registered ✅</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span style={{ fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 700, color: 'var(--teal)' }}>{result.ticketId}</span>
              <span className="badge badge-blue">Save this ID to track status</span>
            </div>
          </div>

          {/* Status tracker */}
          <div style={{ marginBottom: 24 }}>
            <div className="status-track">
              {STEP_LABELS.map((s, i) => (
                <div key={s} className="status-step">
                  <div className={`step-dot ${i === 0 ? 'active' : ''}`}>{i + 1}</div>
                  <div className="step-label">{s}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Classification */}
          <div className="ai-result-box" style={{ marginBottom: 20 }}>
            <div className="ai-label">🤖 IBM Granite AI Classification</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="badge badge-blue">Category: {ai?.category}</span>
              <span className="badge" style={{ background: '#fef2f2', color: (urgencyColor as any)[form.urgency] || 'var(--red)' }}>
                Urgency Score: {ai?.urgencyScore}/10
              </span>
              {ai?.isInCriticalQueue && <span className="badge badge-red">🚨 Critical Queue</span>}
            </div>
            <div style={{ marginBottom: 10 }}>
              <strong style={{ fontSize: '0.85rem' }}>AI Case Summary:</strong>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-700)', marginTop: 4 }}>{ai?.caseSummary}</p>
            </div>
            {ai?.riskFactors?.length > 0 && (
              <div style={{ marginBottom: 10 }}>
                <strong style={{ fontSize: '0.82rem' }}>Risk Factors Identified:</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                  {ai.riskFactors.map((r: string) => <span key={r} className="badge badge-orange">{r}</span>)}
                </div>
              </div>
            )}
            {ai?.suggestedActions?.length > 0 && (
              <div>
                <strong style={{ fontSize: '0.82rem' }}>Suggested Next Actions:</strong>
                <ul style={{ margin: '4px 0 0 16px' }}>
                  {ai.suggestedActions.map((a: string) => <li key={a} style={{ fontSize: '0.82rem', color: 'var(--gray-700)' }}>{a}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            <Phone size={16} style={{ flexShrink: 0 }} />
            <span>{result.emergencyMessage}</span>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="/grievance/track" className="btn btn-primary">📍 Track This Complaint</a>
            <button className="btn btn-ghost" onClick={() => { setSubmitted(false); setForm(defaultForm); }}>File Another Complaint</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>🛡️ Grievance & Safety Reporting</h1>
        <p>Report unsafe conditions, wage issues, harassment, or other concerns safely and securely.</p>
      </div>

      <div className="alert alert-error" style={{ marginBottom: 20 }}>
        <AlertTriangle size={18} style={{ flexShrink: 0 }} />
        <span><strong>Emergency:</strong> For immediate danger, contact local emergency services or the official labor helpline: <strong>1800-11-6666</strong> (Toll Free, 24/7)</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="two-col" style={{ alignItems: 'start' }}>
          <div>
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-title" style={{ marginBottom: 16 }}>📝 Complaint Details</div>

              <div className="form-group">
                <label className="form-label required">Category of Issue</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {GRIEVANCE_CATEGORIES.map(cat => (
                    <label key={cat} style={{
                      display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
                      padding: '8px 12px', borderRadius: 8, fontSize: '0.85rem',
                      border: `1.5px solid ${form.category === cat ? 'var(--teal)' : 'var(--border)'}`,
                      background: form.category === cat ? 'var(--teal-bg)' : 'white',
                      transition: 'all 0.15s'
                    }}>
                      <input type="radio" name="category" value={cat} checked={form.category === cat} onChange={() => update('category', cat)} style={{ display: 'none' }} />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label required">Describe the Issue</label>
                <div className="input-with-voice" style={{ position: 'relative' }}>
                  <textarea
                    className="form-control"
                    value={form.description}
                    onChange={e => update('description', e.target.value)}
                    rows={5}
                    placeholder="Please describe what happened. Include: when it happened, what the problem is, and who is involved (optional). Be as specific as you can."
                    required
                  />
                  <button type="button" className="voice-btn" style={{ position: 'absolute', bottom: 10, right: 10, top: 'auto', transform: 'none' }} title="Voice input placeholder">
                    <Mic size={16} />
                  </button>
                </div>
                <div className="form-hint">🤖 IBM Granite AI will automatically classify the urgency and risk factors</div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">District</label>
                  <select className="form-control" value={form.district} onChange={e => update('district', e.target.value)}>
                    {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Sector</label>
                  <select className="form-control" value={form.sector} onChange={e => update('sector', e.target.value)}>
                    {SECTORS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Employer / Contractor Name (optional)</label>
                <input className="form-control" value={form.employerName} onChange={e => update('employerName', e.target.value)} placeholder="Company or contractor name" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Urgency Level</label>
                  <select className="form-control" value={form.urgency} onChange={e => update('urgency', e.target.value)}>
                    {URGENCY_LEVELS.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Contact Method</label>
                  <select className="form-control" value={form.preferredContact} onChange={e => update('preferredContact', e.target.value)}>
                    {['Phone', 'WhatsApp', 'NGO Visit', 'Email', 'Anonymous'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Photo Evidence</label>
                <div style={{
                  border: '2px dashed var(--border)', borderRadius: 8, padding: '20px',
                  textAlign: 'center', color: 'var(--gray-500)', fontSize: '0.85rem', cursor: 'pointer'
                }}>
                  📎 Photo attachment (click to attach — demo placeholder)<br />
                  <span style={{ fontSize: '0.78rem' }}>Supported: JPG, PNG, PDF up to 5MB</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="card" style={{ marginBottom: 20, background: form.isAnonymous ? '#fff7ed' : '#f0fdf4', border: `1.5px solid ${form.isAnonymous ? '#fdba74' : '#86efac'}` }}>
              <div className="card-title" style={{ marginBottom: 14 }}>
                {form.isAnonymous ? <><EyeOff size={18} /> Anonymous Mode Active</> : <><Eye size={18} /> Identity Reporting</>}
              </div>

              <label style={{
                display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer',
                padding: 14, borderRadius: 8, background: 'white', border: '1.5px solid var(--border)', marginBottom: 12
              }}>
                <input type="checkbox" checked={form.isAnonymous} onChange={e => update('isAnonymous', e.target.checked)} style={{ marginTop: 3 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>🕵️ Report Anonymously</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--gray-600)', marginTop: 4 }}>
                    Your name, contact, and identity will be completely hidden from officers. Only the complaint content will be visible.
                  </div>
                </div>
              </label>

              {!form.isAnonymous && (
                <>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input className="form-control" value={form.workerName} onChange={e => update('workerName', e.target.value)} placeholder="Your name (optional if not anonymous)" />
                  </div>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', fontSize: '0.85rem' }}>
                    <input type="checkbox" checked={form.consentGiven} onChange={e => update('consentGiven', e.target.checked)} style={{ marginTop: 3 }} />
                    I consent to sharing my identity details with authorized labour officers for resolution of this complaint.
                  </label>
                </>
              )}
            </div>

            {/* Info cards */}
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-title" style={{ marginBottom: 10 }}>🤖 How AI Helps</div>
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {[
                  'Granite AI classifies urgency and risk',
                  'Auto-routes critical cases to alert queue',
                  'Generates case summary for officers',
                  'Suggests immediate safety actions',
                ].map(i => <li key={i} style={{ fontSize: '0.85rem', color: 'var(--gray-700)', marginBottom: 6 }}>{i}</li>)}
              </ul>
            </div>

            <div className="card">
              <div className="card-title" style={{ marginBottom: 10 }}>📞 Emergency Contacts</div>
              {[
                { label: 'Labour Helpline (Free)', number: '1800-11-6666' },
                { label: 'e-Shram', number: '14434' },
                { label: 'Women Helpline', number: '181' },
                { label: 'Emergency Services', number: '112' }
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--gray-700)' }}>{c.label}</span>
                  <a href={`tel:${c.number}`} style={{ fontWeight: 700, color: 'var(--teal)', textDecoration: 'none' }}>{c.number}</a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-danger btn-lg" disabled={loading} style={{ width: '100%', marginTop: 4 }}>
          {loading ? <><span className="spinner" /> Submitting & AI Classification…</> : '🚨 Submit Complaint'}
        </button>
      </form>
    </div>
  );
}
