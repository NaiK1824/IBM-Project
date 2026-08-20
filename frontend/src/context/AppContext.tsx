import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { UserRole, UserSession } from '../types';

interface AppContextType {
  user: UserSession | null;
  setUser: (user: UserSession | null) => void;
  language: string;
  setLanguage: (lang: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const DEMO_USERS: Record<UserRole, UserSession> = {
  worker: { role: 'worker', name: 'Ramesh Kumar', id: 'WRK-001', district: 'Surat' },
  officer: { role: 'officer', name: 'Priya Shah (Labour Officer)', id: 'LO-SURAT-01', district: 'Surat' },
  ngo: { role: 'ngo', name: 'Swati Mehta (NGO Helpdesk)', id: 'NGO-001', district: 'Ahmedabad' },
  employer: { role: 'employer', name: 'Rajesh Patel (Employer)', id: 'EMP-001', district: 'Surat' }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [language, setLanguage] = useState('en');

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{ user, setUser, language, setLanguage, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
