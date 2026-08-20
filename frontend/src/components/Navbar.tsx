import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LogOut, Globe, LayoutDashboard, Users, FileText, DollarSign, AlertTriangle, Map, HelpCircle, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { user, logout, language, setLanguage } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const workerLinks = [
    { to: '/worker', label: 'My Dashboard', icon: <LayoutDashboard size={14} /> },
    { to: '/worker/profile', label: 'My Profile', icon: <Users size={14} /> },
    { to: '/welfare', label: 'Welfare Schemes', icon: <FileText size={14} /> },
    { to: '/wages', label: 'Wage Check', icon: <DollarSign size={14} /> },
    { to: '/grievance', label: 'Report Issue', icon: <AlertTriangle size={14} /> },
    { to: '/grievance/track', label: 'Track Complaint', icon: <FileText size={14} /> },
    { to: '/help', label: 'Help', icon: <HelpCircle size={14} /> },
  ];

  const officerLinks = [
    { to: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={14} /> },
    { to: '/map', label: 'Worker Map', icon: <Map size={14} /> },
    { to: '/welfare', label: 'Schemes', icon: <FileText size={14} /> },
    { to: '/wages', label: 'Wage Monitor', icon: <DollarSign size={14} /> },
    { to: '/grievance/track', label: 'Grievances', icon: <AlertTriangle size={14} /> },
    { to: '/help', label: 'Help', icon: <HelpCircle size={14} /> },
  ];

  const ngoLinks = [
    { to: '/worker', label: 'Workers', icon: <Users size={14} /> },
    { to: '/welfare', label: 'Schemes', icon: <FileText size={14} /> },
    { to: '/grievance', label: 'File Grievance', icon: <AlertTriangle size={14} /> },
    { to: '/grievance/track', label: 'Track Cases', icon: <FileText size={14} /> },
    { to: '/map', label: 'Map', icon: <Map size={14} /> },
    { to: '/help', label: 'Help', icon: <HelpCircle size={14} /> },
  ];

  const links = user?.role === 'officer' ? officerLinks :
                user?.role === 'ngo' ? ngoLinks : workerLinks;

  const roleLabel: Record<string, string> = {
    worker: 'Worker', officer: 'Labour Officer', ngo: 'NGO Helpdesk', employer: 'Employer'
  };

  return (
    <nav className="navbar">
      <NavLink to={user?.role === 'officer' ? '/admin' : '/worker'} className="navbar-brand">
        <div className="brand-icon">🌟</div>
        <span>Migrant Mitra AI</span>
      </NavLink>

      <div className="navbar-links">
        {links.map(link => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'active' : ''}>
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-right">
        <div className="lang-switcher">
          <select value={language} onChange={e => setLanguage(e.target.value)} title="Select language">
            <option value="en">🌐 EN</option>
            <option value="hi">हिंदी</option>
            <option value="gu">ગુજ</option>
            <option value="hinglish">Hin</option>
          </select>
        </div>

        {user && (
          <div className="user-badge">
            <div className="avatar">{user.name.charAt(0)}</div>
            <span style={{ fontSize: '0.8rem', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {roleLabel[user.role] || user.role}
            </span>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="btn btn-ghost btn-sm"
          style={{ color: 'rgba(255,255,255,0.8)', borderColor: 'rgba(255,255,255,0.3)' }}
          title="Logout"
        >
          <LogOut size={14} />
        </button>
      </div>
    </nav>
  );
}
