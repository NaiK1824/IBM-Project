import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Send, AlertTriangle, Users, FileText, DollarSign, CheckCircle, Bell } from 'lucide-react';
import { DISTRICTS } from '../types';
import toast from 'react-hot-toast';

const COLORS = ['#0d7490', '#0f2d5c', '#ea580c', '#16a34a', '#7c3aed', '#d97706', '#dc2626'];

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [aiQ, setAiQ] = useState('');
  const [aiA, setAiA] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [districtFilter, setDistrictFilter] = useState('');

  useEffect(() => {
    dashboardAPI.getSummary()
      .then((res: any) => setData(res?.data))
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  const askAI = async () => {
    if (!aiQ.trim()) return;
    setAiLoading(true);
    setAiA('');
    try {
      const res = await dashboardAPI.askQuestion(aiQ) as any;
      setAiA(res?.data?.answer || 'No answer available.');
    } catch {
      setAiA('Could not process question. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) return <div className="loading-overlay"><span className="spinner spinner-dark" /> Loading dashboard…</div>;
  if (!data) return <div className="page-wrapper"><div className="alert alert-error">Failed to load data</div></div>;

  const sectorData = Object.entries(data.bySector || {}).map(([name, value]) => ({ name, value: value as number }));
  const stateData = Object.entries(data.byState || {}).map(([name, value]) => ({ name, value: value as number })).slice(0, 6);
  const districtData = Object.entries(data.byDistrict || {}).map(([name, workers]) => ({ name, workers: workers as number }));
  const timelineData = Object.entries(data.grievanceTimeline || {}).sort().map(([month, count]) => ({ month, Grievances: count }));
  const schemeData = Object.entries(data.schemeEnrollment || {}).map(([name, enrolled]) => ({
    name: name.length > 12 ? name.substring(0, 12) + '…' : name, enrolled: enrolled as number,
    target: data.totalWorkers
  }));

  const filteredGrievances = districtFilter
    ? (data.recentGrievances || []).filter((g: any) => g.district === districtFilter)
    : (data.recentGrievances || []);

  const suggestionQs = [
    'Which district has the highest wage-risk cases?',
    'Show construction workers eligible for e-Shram',
    'Summarize urgent safety complaints in Surat',
    'Which sector needs more welfare awareness camps?'
  ];

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--navy)' }}>🏛️ Labor Welfare Dashboard</h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.92rem' }}>Real-time overview of migrant worker welfare, wages, and safety across Gujarat.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <select className="form-control" style={{ width: 160 }} value={districtFilter} onChange={e => setDistrictFilter(e.target.value)}>
            <option value="">All Districts</option>
            {DISTRICTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Top stats */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Workers', value: data.totalWorkers, icon: '👷', cls: '', color: 'var(--teal)' },
          { label: 'Open Grievances', value: data.openGrievances, icon: '📋', cls: 'orange', color: 'var(--orange)' },
          { label: 'Critical Alerts', value: data.criticalAlerts, icon: '🚨', cls: 'red', color: 'var(--red)' },
          { label: 'Wage Concerns', value: data.wageConcerns, icon: '💰', cls: 'orange', color: 'var(--orange)' },
          { label: 'Resolved Cases', value: data.resolvedCases, icon: '✅', cls: 'green', color: 'var(--green)' },
          { label: 'Seeking Jobs', value: data.seekingJob, icon: '💼', cls: '', color: 'var(--teal)' },
          { label: 'Exploitation Cases', value: data.exploitationCases, icon: '⚠️', cls: 'red', color: 'var(--red)' },
          { label: 'Welfare Schemes', value: data.totalSchemes, icon: '📃', cls: 'navy', color: 'var(--navy)' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.cls}`}>
            <div className="stat-icon" style={{ background: `${s.color}18`, color: s.color }}>{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="two-col" style={{ marginBottom: 24 }}>
        {/* Workers by sector */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>👷 Workers by Sector</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={sectorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#0d7490" radius={[4, 4, 0, 0]} name="Workers" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Home state pie */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>🗺️ Home State Distribution</div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={stateData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                {stateData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="two-col" style={{ marginBottom: 24 }}>
        {/* Grievances timeline */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>📈 Grievances Over Time</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="Grievances" stroke="#ea580c" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Workers by district */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>📍 Workers by District</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={districtData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={70} />
              <Tooltip />
              <Bar dataKey="workers" fill="#0f2d5c" radius={[0, 4, 4, 0]} name="Workers" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Scheme enrollment */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-title">📃 Welfare Scheme Enrollment Progress</div>
          <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Target: {data.totalWorkers} workers</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {schemeData.map(s => (
            <div key={s.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--gray-700)' }}>{s.name}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>{s.enrolled}/{s.target} ({Math.round((s.enrolled / s.target) * 100)}%)</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${(s.enrolled / s.target) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Grievances Table */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-title">🚨 Recent Grievances</div>
          <select className="form-control" style={{ width: 140 }} value={districtFilter} onChange={e => setDistrictFilter(e.target.value)}>
            <option value="">All Districts</option>
            {DISTRICTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ticket</th><th>Category</th><th>District</th><th>Urgency</th>
                <th>Status</th><th>Critical</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredGrievances.map((g: any) => (
                <tr key={g.ticketId}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--teal)', fontWeight: 700 }}>{g.ticketId}</td>
                  <td style={{ fontSize: '0.85rem' }}>{g.category}</td>
                  <td>{g.district}</td>
                  <td>
                    <span className={`badge ${g.urgency === 'Critical' ? 'badge-red' : g.urgency === 'High' ? 'badge-orange' : g.urgency === 'Medium' ? 'badge-yellow' : 'badge-green'}`}>
                      {g.urgency}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${g.status === 'Resolved' ? 'badge-green' : g.status === 'Assigned' ? 'badge-teal' : g.status === 'Under Review' ? 'badge-yellow' : 'badge-blue'}`}>
                      {g.status}
                    </span>
                  </td>
                  <td>{g.isInCriticalQueue ? <span className="badge badge-red">🚨</span> : '—'}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{g.reportedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Workers needing assistance */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title" style={{ marginBottom: 12 }}>🆘 Workers Needing Welfare Assistance</div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Worker ID</th><th>Sector</th><th>District</th><th>Home State</th><th>Has Docs</th><th>Seeking Job</th></tr>
            </thead>
            <tbody>
              {(data.needingAssistance || []).slice(0, 8).map((w: any) => (
                <tr key={w.anonymizedId}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{w.anonymizedId}</td>
                  <td>{w.sector}</td>
                  <td>{w.district}</td>
                  <td>{w.homeState}</td>
                  <td>{w.hasDocuments ? <span className="badge badge-green">Yes</span> : <span className="badge badge-red">No</span>}</td>
                  <td>{w.seekingJob ? <span className="badge badge-orange">Yes</span> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Dashboard Assistant */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-title">🤖 AI Dashboard Assistant</div>
          <div className="ai-chip">IBM Granite LLM</div>
        </div>
        <p style={{ fontSize: '0.88rem', color: 'var(--gray-600)', marginBottom: 16 }}>
          Ask questions about the dashboard data. The AI answers only from available platform data.
        </p>
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <input
            className="form-control"
            value={aiQ}
            onChange={e => setAiQ(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && askAI()}
            placeholder="e.g. Which district has the highest wage-risk cases?"
            disabled={aiLoading}
          />
          <button className="btn btn-primary" onClick={askAI} disabled={aiLoading || !aiQ.trim()}>
            {aiLoading ? <span className="spinner" /> : <Send size={16} />}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          {suggestionQs.map(q => (
            <button key={q} onClick={() => { setAiQ(q); }} style={{
              background: 'var(--gray-50)', border: '1px solid var(--border)',
              borderRadius: 20, padding: '5px 12px', cursor: 'pointer', fontSize: '0.78rem',
              color: 'var(--navy)', transition: 'background 0.1s'
            }}>
              {q}
            </button>
          ))}
        </div>

        {aiA && (
          <div className="ai-result-box">
            <div className="ai-label">🤖 Granite AI Response</div>
            <p style={{ fontSize: '0.9rem', color: 'var(--gray-800)', lineHeight: 1.6 }}>{aiA}</p>
          </div>
        )}
      </div>

      <p className="disclaimer">
        Dashboard data represents platform registrations only. AI-assisted analysis is for guidance and does not replace official government records.
      </p>
    </div>
  );
}
