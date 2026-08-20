// Shared TypeScript types for Migrant Mitra AI

export type UserRole = 'worker' | 'officer' | 'ngo' | 'employer';

export interface UserSession {
  role: UserRole;
  name: string;
  id: string;
  district?: string;
}

export interface Worker {
  id: string;
  anonymizedId: string;
  name: string;
  mobile?: string;
  age: number;
  ageGroup: string;
  gender: string;
  homeState: string;
  language: string;
  currentDistrict: string;
  currentCity: string;
  sector: string;
  skills: string[];
  skillsRaw?: string;
  experience: string;
  dailyWage: number;
  monthlyWage: number;
  employerName?: string;
  hasDocuments: boolean;
  seekingJob: boolean;
  lat: number;
  lng: number;
  registeredAt: string;
  status: string;
}

export interface Scheme {
  id: string;
  name: string;
  nameHindi?: string;
  nameGujarati?: string;
  category: string;
  description: string;
  benefits: string[];
  documents: string[];
  nextSteps: string;
  contactInfo: string;
  priority: string;
  eligibility: {
    ageMin: number;
    ageMax: number;
    sectors: string[];
    genders: string[];
    incomeLimit: number;
  };
}

export interface WageReport {
  id: string;
  workerId: string;
  sector: string;
  district: string;
  jobRole: string;
  dailyWage: number;
  monthlyWage: number;
  workingHours: number;
  overtimeHours: number;
  paymentFrequency: string;
  paymentDelayed: boolean;
  wageDeduction: boolean;
  deductionReason?: string;
  reportedAt: string;
  status: string;
  fairnessStatus: string;
}

export interface Grievance {
  id: string;
  ticketId: string;
  workerId?: string;
  workerName: string;
  isAnonymous: boolean;
  category: string;
  description: string;
  district: string;
  sector: string;
  employerName?: string;
  photoAttached: boolean;
  urgency: string;
  preferredContact: string;
  status: string;
  assignedTo?: string;
  aiCategory?: string;
  aiUrgencyScore?: number;
  aiRiskFactors?: string[];
  aiSuggestedActions?: string[];
  aiCaseSummary?: string;
  isInCriticalQueue: boolean;
  reportedAt: string;
  resolvedAt?: string;
  statusHistory: { status: string; timestamp: string; note: string }[];
}

export interface DashboardStats {
  totalWorkers: number;
  bySector: Record<string, number>;
  byState: Record<string, number>;
  byDistrict: Record<string, number>;
  openGrievances: number;
  criticalAlerts: number;
  resolvedCases: number;
  wageConcerns: number;
  exploitationCases: number;
  schemeEnrollment: Record<string, number>;
  grievanceTimeline: Record<string, number>;
  recentGrievances: Partial<Grievance>[];
  needingAssistance: Partial<Worker>[];
  totalSchemes: number;
  seekingJob: number;
}

export const SECTORS = ['Construction', 'Textile', 'Diamond Polishing', 'Factory', 'Domestic Work', 'Other'];
export const DISTRICTS = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bharuch'];
export const HOME_STATES = ['Uttar Pradesh', 'Bihar', 'Odisha', 'Rajasthan', 'Madhya Pradesh', 'Maharashtra', 'West Bengal', 'Chhattisgarh'];
export const AGE_GROUPS = ['18-25', '25-35', '35-45', '45+'];
export const LANGUAGES = ['Hindi', 'Odia', 'Marathi', 'Bengali', 'Chhattisgarhi', 'Gujarati', 'Rajasthani', 'Other'];
export const GRIEVANCE_CATEGORIES = [
  'Unsafe workplace', 'Non-payment or delayed wage', 'Excessive work hours',
  'Harassment', 'Missing safety equipment', 'Forced labor concern',
  'Contractor issue', 'Other'
];
export const URGENCY_LEVELS = ['Low', 'Medium', 'High', 'Critical'];
export const STATUS_COLORS: Record<string, string> = {
  'Fair': '#16a34a',
  'Below Fair Range': '#d97706',
  'Potential Wage Exploitation': '#dc2626',
  'Submitted': '#6366f1',
  'Under Review': '#d97706',
  'Assigned': '#2563eb',
  'Resolved': '#16a34a',
  'Critical': '#dc2626',
  'High': '#ea580c',
  'Medium': '#ca8a04',
  'Low': '#16a34a'
};
