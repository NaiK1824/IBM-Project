import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip as MapTooltip } from 'react-leaflet';
import { workersAPI } from '../services/api';
import { SECTORS, DISTRICTS, HOME_STATES } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SECTOR_COLORS: Record<string, string> = {
  'Construction': '#0f2d5c',
  'Textile': '#0d7490',
  'Diamond Polishing': '#d97706',
  'Factory': '#7c3aed',
  'Domestic Work': '#ea580c',
  'Other': '#64748b'
};

export default function WorkerMap() {
  const [workers, setWorkers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ district: '', sector: '', state: '' });
  const [tab, setTab] = useState<'map' | 'chart'>('map');

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = () => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (filters.district) params.district = filters.district;
    if (filters.sector) params.sector = filters.sector;
    if (filters.state) params.state = filters.state;
    Promise.all([
      workersAPI.getAll(params),
      workersAPI.getStats()
    ]).then(([w, s]: any[]) => {
      setWorkers(w?.data || []);
      setStats(s?.data);
    }).catch(() => {})
      .finally(() => setLoading(false));
  };

  const sectorChartData = stats ? Object.entries(stats.bySector || {}).map(([name, value]) => ({ name: name.split(' ')[0], value })) : [];
  const districtChartData = stats ? Object.entries(stats.byDistrict || {}).map(([name, value]) => ({ name, value })) : [];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>🗺️ Worker Map & Analytics</h1>
        <p>Aggregated worker distribution across Gujarat. Exact addresses are never shown for privacy.</p>
      </div>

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
            <label className="form-label">Sector</label>
            <select className="form-control" value={filters.sector} onChange={e => setFilters(f => ({ ...f, sector: e.target.value }))}>
              <option value="">All Sectors</option>
              {SECTORS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ margin: 0, minWidth: 160 }}>
            <label className="form-label">Home State</label>
            <select className="form-control" value={filters.state} onChange={e => setFilters(f => ({ ...f, state: e.target.value }))}>
              <option value="">All States</option>
              {HOME_STATES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ color: 'var(--gray-600)', fontSize: '0.88rem', paddingBottom: 2 }}>
            Showing: <strong>{workers.length}</strong> workers
          </div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'map' ? 'active' : ''}`} onClick={() => setTab('map')}>🗺️ Map View</button>
        <button className={`tab-btn ${tab === 'chart' ? 'active' : ''}`} onClick={() => setTab('chart')}>📊 Analytics</button>
      </div>

      {tab === 'map' && (
        <>
          {/* Legend */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
            {Object.entries(SECTOR_COLORS).map(([sector, color]) => (
              <div key={sector} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: color }} />
                {sector}
              </div>
            ))}
          </div>

          <div className="map-container" style={{ zIndex: 0 }}>
            {loading ? (
              <div className="loading-overlay">
                <span className="spinner spinner-dark" /> Loading map data…
              </div>
            ) : (
              <MapContainer
                center={[22.3, 72.6]}
                zoom={7}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {workers.map((w, i) => (
                  <CircleMarker
                    key={w.id || i}
                    center={[w.lat || 22.3, w.lng || 72.6]}
                    radius={9}
                    fillColor={SECTOR_COLORS[w.sector] || '#64748b'}
                    color="white"
                    weight={1.5}
                    fillOpacity={0.8}
                  >
                    <MapTooltip>{w.sector} — {w.currentDistrict}</MapTooltip>
                    <Popup>
                      <div style={{ fontFamily: 'inherit', fontSize: '0.85rem', minWidth: 180 }}>
                        <strong>{w.anonymizedId || w.id}</strong><br />
                        <span>Sector: {w.sector}</span><br />
                        <span>District: {w.currentDistrict}</span><br />
                        <span>Home State: {w.homeState}</span><br />
                        <span>Skills: {w.skills?.slice(0, 2).join(', ') || '—'}</span><br />
                        {w.seekingJob && <span style={{ color: 'var(--orange)', fontWeight: 700 }}>🔍 Seeking Job</span>}
                      </div>
                    </Popup>
                  </CircleMarker>
                ))}
              </MapContainer>
            )}
          </div>

          <div className="alert alert-info" style={{ marginTop: 12 }}>
            🔒 <strong>Privacy note:</strong> Map shows approximate locations only. Exact worker addresses are never displayed publicly.
          </div>
        </>
      )}

      {tab === 'chart' && !loading && (
        <div>
          <div className="two-col">
            <div className="card">
              <div className="card-title" style={{ marginBottom: 12 }}>👷 Workers by Sector</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={sectorChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0d7490" radius={[4, 4, 0, 0]} name="Workers" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div className="card-title" style={{ marginBottom: 12 }}>📍 Workers by District</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={districtChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0f2d5c" radius={[4, 4, 0, 0]} name="Workers" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Stats summary */}
          {stats && (
            <div className="card" style={{ marginTop: 20 }}>
              <div className="card-title" style={{ marginBottom: 16 }}>📊 Summary Statistics</div>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-value">{stats.total}</div>
                  <div className="stat-label">Total Registered</div>
                </div>
                <div className="stat-card green">
                  <div className="stat-value">{stats.withDocuments}</div>
                  <div className="stat-label">Have Documents</div>
                </div>
                <div className="stat-card orange">
                  <div className="stat-value">{stats.seekingJob}</div>
                  <div className="stat-label">Seeking Employment</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{Object.keys(stats.byState || {}).length}</div>
                  <div className="stat-label">Source States</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
