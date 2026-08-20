import React, { useState, useEffect } from 'react';
import { grievancesAPI } from '../services/api';
import { DISTRICTS, SECTORS, STATUS_COLORS, GRIEVANCE_CATEGORIES, URGENCY_LEVELS } from '../types';
import toast from 'react-hot-toast';
import { Search, RefreshCw, AlertTriangle, CheckCircle, Clock, User, Filter } from 'lucide-react';

const STATUS_STEPS = ['Submitted', 'Under Review', 'Assigned', 'Resolved'];

function StatusTracker({ currentStatus }: { currentStatus: string }) {
  const idx = STATUS_STEPS.indexOf(currentStatus);
  return (
    <div className="status-track" style={{ margin: '12px 0' }}>
      {STATUS_STEPS.map((s, i) => (
        <div key={s} className="status-step">
          <div className={`step-dot ${i < idx ? 'done' : i === idx ? 'active' : ''}`}>
            {i < idx ? '✓' : i + 1}
          </div>
          <div className="step-label">{s}</div>
        </div>
      ))}
    </div>
  );
}

export default function GrievanceTracking() {
  const [ticketSearch, setTicketSearch] = useState('');
  const [foundTicket, setFoundTicket] = useState<any>(null);
  const [searching, setSearching] = useState(false);
  const [allGrievances, setAllGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ district: '', sector: '', status: '', urgency: '' });
  const [tab, setTab] = useState<'search' | 'list'>('list');
  const [updating, setUpdating] = useState(false);
  const [updateForm, setUpdateForm] = useState({ status: '', note: '', assignedTo: '' });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = () => {
    setLoading(true);
    const params: any = {};
    if (filters.district) params.district = filters.district;
    if (filters.sector) params.sector = filters.sector;
    if (filters.status) params.status = filters.status;
    if (filters.urgency) params.urgency = filters.urgency;
    grievancesAPI.getAll(params)
      .then((res: any) => setAllGrievances(res?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  const searchTicket = async () => {
    if (!ticketSearch.trim()) { toast.error('Enter a ticket ID'); return; }
    setSearching(true);
    try {
      const res = await grievancesAPI.getByTicket(ticketSearch.trim()) as any;
      setFoundTicket(res?.data);
      if (!res?.data) toast.error('Ticket not found');
    } catch {
      toast.error('Ticket not found. Check the ID and try again.');
      setFoundTicket(null);
    } finally {
      setSearching(false);
    }
  };

  const updateStatus = async (ticketId: string) => {
    if (!updateForm.status) { toast.error('Select a status'); return; }
    setUpdating(true);
    try {
      await grievancesAPI.updateStatus(ticketId, updateForm);
      toast.success('Status updated!');
      setFoundTicket((prev: any) => prev ? { ...prev, status: updateForm.status } : null);
      fetchAll();
    } catch {
      toast.error('Update failed');
    } finally {
      setUpdating(false);
    }
  };

  const urgencyBadge = (u: string) => {
    const cls = { Critical: 'badge-red', High: 'badge-orange', Medium: 'badge-yellow', Low: 'badge-green' }[u] || 'badge-gray';
    return <span className={`badge ${cls}`}>{u}</span>;
  };

  const statusBadge = (s: string) => {
    const cls = { Submitted: 'badge-blue', 'Under Review': 'badge-yellow', Assigned: 'badge-teal', Resolved: 'badge-green' }[s] || 'badge-gray';
    return <span className={`badge ${cls}`}>{s}</span>;
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>📍 Grievance Tracking</h1>
        <p>Track complaint status by ticket ID, or view all grievances (officer view).</p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'list' ? 'active' : ''}`} onClick={() => setTab('list')}>
          📋 All Complaints
        </button>
        <button className={`tab-btn ${tab === 'search' ? 'active' : ''}`} onClick={() => setTab('search')}>
          🔍 Track by Ticket ID
        </button>
      </div>

      {tab === 'search' && (
        <div>
          <div className="card" style={{ maxWidth: 520, marginBottom: 20 }}>
            <div className="card-title" style={{ marginBottom: 14 }}>🔍 Track Your Complaint</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <input
                className="form-control"
                value={ticketSearch}
                onChange={e => setTicketSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && searchTicket()}
                placeholder="Enter ticket ID e.g. GM-2026-0001"
              />
              <button className="btn btn-teal" onClick={searchTicket} disabled={searching}>
                {searching ? <span className="spinner" /> : <Search size={16} />}
                {searching ? '' : 'Search'}
              </button>
            </div>
            <div className="form-hint">You received this ticket ID when you submitted your complaint.</div>
          </div>

          {foundTicket && (
            <div className="card" style={{ maxWidth: 680 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                <div>
                  <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '1rem', color: 'var(--teal)' }}>{foundTicket.ticketId}</span>
                  {foundTicket.isInCriticalQueue && <span className="badge badge-red" style={{ marginLeft: 10 }}>🚨 Critical</span>}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {urgencyBadge(foundTicket.urgency)}
                  {statusBadge(foundTicket.status)}
                </div>
              </div>

              <StatusTracker currentStatus={foundTicket.status} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16, fontSize: '0.88rem' }}>
                <div><span style={{ color: 'var(--gray-500)' }}>Category:</span> <strong>{foundTicket.category}</strong></div>
                <div><span style={{ color: 'var(--gray-500)' }}>District:</span> <strong>{foundTicket.district}</strong></div>
                <div><span style={{ color: 'var(--gray-500)' }}>Sector:</span> <strong>{foundTicket.sector}</strong></div>
                <div><span style={{ color: 'var(--gray-500)' }}>Reported:</span> <strong>{foundTicket.reportedAt}</strong></div>
                {foundTicket.resolvedAt && <div><span style={{ color: 'var(--gray-500)' }}>Resolved:</span> <strong>{foundTicket.resolvedAt}</strong></div>}
                {foundTicket.assignedTo && <div><span style={{ color: 'var(--gray-500)' }}>Assigned To:</span> <strong>{foundTicket.assignedTo}</strong></div>}
              </div>

              <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: 14, marginBottom: 16 }}>
                <strong style={{ fontSize: '0.85rem' }}>Complaint Description:</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--gray-700)', marginTop: 6, lineHeight: 1.6 }}>{foundTicket.description}</p>
              </div>

              {foundTicket.aiCaseSummary && (
                <div className="ai-result-box" style={{ marginBottom: 16 }}>
                  <div className="ai-label">🤖 AI Case Summary</div>
                  <p style={{ fontSize: '0.85rem' }}>{foundTicket.aiCaseSummary}</p>
                </div>
              )}

              {/* Status history */}
              <div>
                <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: 8 }}>Status History</strong>
                {foundTicket.statusHistory?.map((h: any, i: number) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '0.82rem' }}>
                    {statusBadge(h.status)}
                    <span style={{ color: 'var(--gray-500)' }}>{new Date(h.timestamp).toLocaleString()}</span>
                    {h.note && <span style={{ color: 'var(--gray-700)' }}>{h.note}</span>}
                  </div>
                ))}
              </div>

              {/* Officer update form */}
              <div style={{ marginTop: 20, padding: 14, background: '#eff6ff', borderRadius: 8 }}>
                <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: 10 }}>🔧 Update Status (Officer Use)</strong>
                <div className="form-row" style={{ gap: 10 }}>
                  <select className="form-control" value={updateForm.status} onChange={e => setUpdateForm(f => ({ ...f, status: e.target.value }))}>
                    <option value="">Select new status…</option>
                    {STATUS_STEPS.map(s => <option key={s}>{s}</option>)}
                  </select>
                  <input className="form-control" value={updateForm.assignedTo} onChange={e => setUpdateForm(f => ({ ...f, assignedTo: e.target.value }))} placeholder="Assigned to (optional)" />
                </div>
                <input className="form-control" style={{ marginTop: 8 }} value={updateForm.note} onChange={e => setUpdateForm(f => ({ ...f, note: e.target.value }))} placeholder="Update note…" />
                <button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => updateStatus(foundTicket.ticketId)} disabled={updating}>
                  {updating ? <span className="spinner" /> : 'Update Status'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'list' && (
        <div>
          {/* Filters */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div className="form-group" style={{ margin: 0, minWidth: 140 }}>
                <label className="form-label">District</label>
                <select className="form-control" value={filters.district} onChange={e => setFilters(f => ({ ...f, district: e.target.value }))}>
                  <option value="">All Districts</option>
                  {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ margin: 0, minWidth: 140 }}>
                <label className="form-label">Status</label>
                <select className="form-control" value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
                  <option value="">All Status</option>
                  {STATUS_STEPS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ margin: 0, minWidth: 120 }}>
                <label className="form-label">Urgency</label>
                <select className="form-control" value={filters.urgency} onChange={e => setFilters(f => ({ ...f, urgency: e.target.value }))}>
                  <option value="">All</option>
                  {URGENCY_LEVELS.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
              <button className="btn btn-teal btn-sm" onClick={fetchAll}><RefreshCw size={14} /> Filter</button>
            </div>
          </div>

          {loading ? (
            <div className="loading-overlay"><span className="spinner spinner-dark" /> Loading grievances…</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>Category</th>
                    <th>District</th>
                    <th>Sector</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Critical</th>
                    <th>Reported</th>
                  </tr>
                </thead>
                <tbody>
                  {allGrievances.map(g => (
                    <tr key={g.id} style={{ cursor: 'pointer' }} onClick={() => { setFoundTicket(g); setTab('search'); setTicketSearch(g.ticketId); }}>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: 'var(--teal)', fontWeight: 700 }}>{g.ticketId}</td>
                      <td style={{ fontSize: '0.85rem' }}>{g.category}</td>
                      <td>{g.district}</td>
                      <td style={{ fontSize: '0.85rem' }}>{g.sector}</td>
                      <td>{urgencyBadge(g.urgency)}</td>
                      <td>{statusBadge(g.status)}</td>
                      <td>{g.isInCriticalQueue ? <span className="badge badge-red">🚨 Yes</span> : <span style={{ color: 'var(--gray-400)' }}>—</span>}</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>{g.reportedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {allGrievances.length === 0 && <div className="empty-state"><div className="empty-icon">📋</div><h3>No grievances found</h3></div>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
