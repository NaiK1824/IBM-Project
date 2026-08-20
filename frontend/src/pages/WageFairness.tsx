import React, { useState, useEffect } from 'react';
import { wagesAPI } from '../services/api';
import { SECTORS, DISTRICTS, STATUS_COLORS } from '../types';
import toast from 'react-hot-toast';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { AlertTriangle, TrendingDown, CheckCircle, AlertCircle, Mic } from 'lucide-react';

const JOB_ROLES: Record<string, string[]> = {
  'Construction': ['helper', 'mason', 'electrician', 'carpenter', 'plumber', 'painter'],
  'Textile': ['helper', 'weaver', 'tailor', 'embroidery', 'dyeing', 'quality'],
  'Diamond Polishing': ['cleaner', 'sorter', 'polisher', 'senior_polisher', 'grader', 'supervisor'],
  'Factory': ['helper', 'operator', 'technician', 'supervisor', 'skilled_worker', 'chemist'],
  'Domestic Work': ['part_time', 'full_time', 'cook', 'caretaker', 'driver'],
  'Other': ['helper', 'operator', 'other']
};

const defaultForm = {
  sector: 'Construction', district: 'Surat', jobRole: 'mason',
  dailyWage: '400', monthlyWage: '10400', workingHours: '9',
  overtimeHours: '0', paymentFrequency: 'Weekly',
  paymentDelayed: false, wageDeduction: false, deductionReason: ''
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  'Fair': <CheckCircle size={20} color="var(--green)" />,
  'Below Fair Range': <TrendingDown size={20} color="var(--yellow)" />,
  'Potential Wage Exploitation': <AlertTriangle size={20} color="var(--red)" />
};

export default function WageFairness() {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [benchmarks, setBenchmarks] = useState<any>(null);
  const [tab, setTab] = useState<'check' | 'chart' | 'reports'>('check');

  useEffect(() => {
    Promise.all([wagesAPI.getStats(), wagesAPI.getBenchmarks()])
      .then(([s, b]: any[]) => { setStats(s?.data); setBenchmarks(b?.data); })
      .catch(() => {});
  }, []);

  const update = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await wagesAPI.analyze({
        ...form,
        dailyWage: parseInt(form.dailyWage),
        monthlyWage: parseInt(form.monthlyWage),
        workingHours: parseInt(form.workingHours),
        overtimeHours: parseInt(form.overtimeHours)
      }) as any;
      setResult(res?.data?.analysis);
      toast.success('Wage analysis complete!');
    } catch {
      toast.error('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const chartData = stats?.sectorComparison
    ? Object.entries(stats.sectorComparison).map(([sector, data]: any) => ({
        sector: sector.replace(' Polishing', ''),
        'Reported Wage': data.avgReported,
        'Fair Benchmark': data.avgBenchmark
      }))
    : [];

  const fairnessStatusColor = (status: string) => {
    if (status === 'Fair') return '#dcfce7';
    if (status === 'Below Fair Range') return '#fffbeb';
    return '#fef2f2';
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>💰 Wage Fairness Monitoring</h1>
        <p>Compare your wages with local fair-wage benchmarks and detect potential exploitation.</p>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 20 }}>
        <AlertCircle size={18} style={{ flexShrink: 0 }} />
        <span>All analysis uses the words "potential concern" and "requires review." This is AI-assisted guidance only — not a legal judgment.</span>
      </div>

      <div className="tabs">
        {(['check', 'chart', 'reports'] as const).map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'check' ? '🔍 Check My Wage' : t === 'chart' ? '📊 District Charts' : '📋 All Reports'}
          </button>
        ))}
      </div>

      {tab === 'check' && (
        <div className="two-col" style={{ alignItems: 'start' }}>
          <form onSubmit={handleAnalyze}>
            <div className="card">
              <div className="card-title" style={{ marginBottom: 16 }}>📝 Enter Wage Details</div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Work Sector</label>
                  <select className="form-control" value={form.sector} onChange={e => update('sector', e.target.value)}>
                    {SECTORS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">District</label>
                  <select className="form-control" value={form.district} onChange={e => update('district', e.target.value)}>
                    {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Job Role</label>
                <select className="form-control" value={form.jobRole} onChange={e => update('jobRole', e.target.value)}>
                  {(JOB_ROLES[form.sector] || JOB_ROLES['Other']).map(r => (
                    <option key={r} value={r}>{r.replace(/_/g, ' ')}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Daily Wage (₹)</label>
                  <input type="number" className="form-control" value={form.dailyWage} onChange={e => update('dailyWage', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Monthly Wage (₹)</label>
                  <input type="number" className="form-control" value={form.monthlyWage} onChange={e => update('monthlyWage', e.target.value)} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Working Hours/Day</label>
                  <input type="number" className="form-control" value={form.workingHours} onChange={e => update('workingHours', e.target.value)} min="4" max="20" />
                </div>
                <div className="form-group">
                  <label className="form-label">Overtime Hours/Day</label>
                  <input type="number" className="form-control" value={form.overtimeHours} onChange={e => update('overtimeHours', e.target.value)} min="0" max="10" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Payment Frequency</label>
                <select className="form-control" value={form.paymentFrequency} onChange={e => update('paymentFrequency', e.target.value)}>
                  {['Daily', 'Weekly', 'Fortnightly', 'Monthly'].map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input type="checkbox" checked={form.paymentDelayed} onChange={e => update('paymentDelayed', e.target.checked)} />
                  Payment is delayed or withheld
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input type="checkbox" checked={form.wageDeduction} onChange={e => update('wageDeduction', e.target.checked)} />
                  Wages are being deducted
                </label>
              </div>
              {form.wageDeduction && (
                <div className="form-group">
                  <label className="form-label">Reason for Deduction</label>
                  <input className="form-control" value={form.deductionReason} onChange={e => update('deductionReason', e.target.value)} placeholder="e.g. tools, accommodation, food" />
                </div>
              )}
              <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                {loading ? <><span className="spinner" /> Analyzing with IBM Granite…</> : '🤖 Analyze Wage Fairness'}
              </button>
            </div>
          </form>

          <div>
            {!result ? (
              <div className="card" style={{ textAlign: 'center', padding: 48 }}>
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>💰</div>
                <h3 style={{ color: 'var(--navy)', marginBottom: 8 }}>Wage Fairness Checker</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem' }}>Enter your wage details and the AI will compare them with local benchmarks to identify if you are being paid fairly.</p>
                <div className="ai-chip" style={{ margin: '12px auto 0', display: 'inline-flex' }}>🤖 IBM Granite Analysis</div>
              </div>
            ) : (
              <div>
                {/* Status card */}
                <div className="card" style={{ borderLeft: `4px solid ${STATUS_COLORS[result.status]}`, marginBottom: 16, background: fairnessStatusColor(result.status) }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    {STATUS_ICONS[result.status]}
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: STATUS_COLORS[result.status] }}>{result.status}</span>
                    <span className="ai-chip">🤖 AI-assisted guidance</span>
                  </div>
                  <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Your Reported Wage</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--navy)' }}>₹{result.reportedWage}/day</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Fair Benchmark</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--teal)' }}>₹{result.benchmarkWage}/day</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Difference</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: result.percentageDifference < 0 ? 'var(--red)' : 'var(--green)' }}>
                        {result.percentageDifference > 0 ? '+' : ''}{result.percentageDifference}%
                      </div>
                    </div>
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 8 }}>
                    <div className="progress-bar-fill" style={{
                      width: `${Math.min(100, (result.reportedWage / result.benchmarkWage) * 100)}%`,
                      background: STATUS_COLORS[result.status]
                    }} />
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--gray-700)', lineHeight: 1.6 }}>{result.explanation}</p>
                </div>

                {/* Concerns */}
                {result.concerns?.length > 0 && (
                  <div className="card" style={{ marginBottom: 16 }}>
                    <div className="card-title" style={{ marginBottom: 10 }}>⚠️ Potential Concerns Found</div>
                    {result.concerns.map((c: string, i: number) => (
                      <div key={i} className="alert alert-warning" style={{ marginBottom: 8 }}>
                        <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Recommendation */}
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 8 }}>💡 Recommended Action</div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>{result.recommendation}</p>
                  {result.status !== 'Fair' && (
                    <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <a href="/grievance" className="btn btn-orange btn-sm">🛡️ Report This Issue</a>
                      <a href="/help" className="btn btn-ghost btn-sm">📞 Contact Helpline</a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'chart' && stats?.sectorComparison && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">📊 Avg Reported Wage vs Fair Benchmark by Sector</div>
            <span className="ai-chip">🤖 AI-assisted guidance</span>
          </div>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="sector" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v}`} />
              <Tooltip formatter={(v: number) => `₹${v}/day`} />
              <Legend />
              <Bar dataKey="Reported Wage" fill="#0d7490" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Fair Benchmark" fill="#ea580c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="disclaimer">Chart shows average of all submitted reports. AI-assisted guidance only.</p>
        </div>
      )}

      {tab === 'reports' && (
        <RecentWageReports />
      )}
    </div>
  );
}

function RecentWageReports() {
  const [reports, setReports] = useState<any[]>([]);
  useEffect(() => {
    wagesAPI.getAll().then((res: any) => setReports(res?.data || [])).catch(() => {});
  }, []);

  return (
    <div className="card">
      <div className="card-title" style={{ marginBottom: 16 }}>📋 All Wage Reports</div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Sector</th><th>District</th><th>Role</th>
              <th>Daily Wage</th><th>Hours/Day</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(r => (
              <tr key={r.id}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{r.id}</td>
                <td>{r.sector}</td>
                <td>{r.district}</td>
                <td>{r.jobRole?.replace(/_/g,' ')}</td>
                <td>₹{r.dailyWage}/day</td>
                <td>{r.workingHours}h {r.paymentDelayed ? '⚠️' : ''}</td>
                <td>
                  <span className="badge" style={{
                    background: r.fairnessStatus === 'Fair' ? '#dcfce7' : r.fairnessStatus === 'Below Fair Range' ? '#fffbeb' : '#fef2f2',
                    color: STATUS_COLORS[r.fairnessStatus]
                  }}>
                    {r.fairnessStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
