// Mock Grievances Database
const { v4: uuidv4 } = require('uuid');

let grievancesDb = [
  {
    id: "GM-2026-0001", workerId: "WRK-011", workerName: "Anonymous",
    isAnonymous: true, category: "Non-payment or delayed wage",
    description: "My salary has not been paid for 45 days. The contractor keeps saying next week. I have no money for food. Working in Surat construction site near airport road.",
    district: "Surat", sector: "Construction",
    employerName: "Patel Construction (name withheld)", photoAttached: false,
    urgency: "High", preferredContact: "Phone",
    status: "Under Review", assignedTo: "LO-Surat-01",
    ticketId: "GM-2026-0001",
    aiCategory: "Non-payment or delayed wage",
    aiUrgencyScore: 8,
    aiRiskFactors: ["Wage theft", "Food insecurity", "Delayed 45 days"],
    aiSuggestedActions: ["Contact Labour Welfare Officer immediately", "File complaint with Labour Court", "Access emergency food support"],
    aiCaseSummary: "Construction worker reports 45-day salary non-payment by contractor in Surat. High urgency - basic needs at risk.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-08", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-08T10:30:00Z", note: "Complaint received" },
      { status: "Under Review", timestamp: "2025-12-08T14:00:00Z", note: "Assigned to Surat LWO" }
    ]
  },
  {
    id: "GM-2026-0002", workerId: "WRK-003", workerName: "Manoj Oraon",
    isAnonymous: false, category: "Unsafe workplace",
    description: "No helmets or safety equipment provided at construction site. Three workers got injured last month. No first aid box available. Manager says safety equipment costs too much.",
    district: "Surat", sector: "Construction",
    employerName: "Mehta Construction Co", photoAttached: true,
    urgency: "High", preferredContact: "WhatsApp",
    status: "Assigned", assignedTo: "LO-Surat-02",
    ticketId: "GM-2026-0002",
    aiCategory: "Missing safety equipment",
    aiUrgencyScore: 9,
    aiRiskFactors: ["No PPE", "Previous injuries", "Systematic neglect", "Multiple workers at risk"],
    aiSuggestedActions: ["Immediate site inspection required", "Issue safety compliance notice", "Refer to Labour Inspector"],
    aiCaseSummary: "Construction site lacks basic safety equipment. Multiple injuries reported. Site-wide safety risk. Urgent inspection needed.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-05", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-05T09:00:00Z", note: "Complaint received" },
      { status: "Under Review", timestamp: "2025-12-05T11:00:00Z", note: "Reviewed by system" },
      { status: "Assigned", timestamp: "2025-12-06T10:00:00Z", note: "Assigned to Labour Inspector Surat" }
    ]
  },
  {
    id: "GM-2026-0003", workerId: "WRK-014", workerName: "Anonymous",
    isAnonymous: true, category: "Non-payment or delayed wage",
    description: "Wage is being cut every month without explanation. Started at 430 per day now receiving only 280. No payslips provided. Asked supervisor but was threatened.",
    district: "Surat", sector: "Diamond Polishing",
    employerName: "Withheld", photoAttached: false,
    urgency: "High", preferredContact: "NGO Visit",
    status: "Submitted",
    ticketId: "GM-2026-0003",
    aiCategory: "Non-payment or delayed wage",
    aiUrgencyScore: 8,
    aiRiskFactors: ["Wage deduction without notice", "No payslips", "Intimidation by employer"],
    aiSuggestedActions: ["Escalate to District Labour Officer", "Connect with NGO helpdesk", "Document wage history"],
    aiCaseSummary: "Diamond polishing worker reports unexplained wage reductions from 430 to 280/day. Intimidation reported. Requires immediate review.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-10", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-10T16:00:00Z", note: "Complaint registered" }
    ]
  },
  {
    id: "GM-2026-0004", workerId: "WRK-029", workerName: "Anonymous",
    isAnonymous: true, category: "Excessive work hours",
    description: "Working 14-15 hours daily in diamond factory. No weekly off since 3 months. If we ask for rest, salary is cut. Several workers feel very tired and sick.",
    district: "Surat", sector: "Diamond Polishing",
    employerName: "Withheld", photoAttached: false,
    urgency: "Medium", preferredContact: "Anonymous",
    status: "Under Review",
    ticketId: "GM-2026-0004",
    aiCategory: "Excessive work hours",
    aiUrgencyScore: 7,
    aiRiskFactors: ["14-15 hour work days", "No weekly rest", "Health concerns", "Wage threat for rest requests"],
    aiSuggestedActions: ["Review against Factories Act working hours", "Site inspection for labor standards", "Worker health assessment"],
    aiCaseSummary: "Multiple diamond polishing workers report 14-15 hour shifts with no weekly off for 3 months. Health risks emerging. Labor standards review needed.",
    isInCriticalQueue: false,
    reportedAt: "2025-12-15", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-15T08:00:00Z", note: "Complaint registered" },
      { status: "Under Review", timestamp: "2025-12-15T10:00:00Z", note: "Under review" }
    ]
  },
  {
    id: "GM-2026-0005", workerId: "WRK-016", workerName: "Champa Devi",
    isAnonymous: false, category: "Contractor issue",
    description: "Our contractor promised Rs 420/day but is paying only Rs 310. When we asked for the difference, he threatened to send us back home without paying dues.",
    district: "Ahmedabad", sector: "Textile",
    employerName: "Heritage Textiles - Contractor", photoAttached: false,
    urgency: "High", preferredContact: "Phone",
    status: "Assigned",
    ticketId: "GM-2026-0005",
    aiCategory: "Contractor issue",
    aiUrgencyScore: 8,
    aiRiskFactors: ["Verbal wage contract breach", "Threat of termination without dues", "Power imbalance"],
    aiSuggestedActions: ["Contact District Labour Office Ahmedabad", "File complaint under Minimum Wages Act", "NGO intervention recommended"],
    aiCaseSummary: "Textile worker reports contractor wage fraud - promised 420 but paying 310/day. Intimidation with threat of non-payment. Formal complaint warranted.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-12", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-12T11:30:00Z", note: "Complaint received" },
      { status: "Under Review", timestamp: "2025-12-12T14:00:00Z", note: "Reviewed" },
      { status: "Assigned", timestamp: "2025-12-13T09:00:00Z", note: "Assigned to Ahmedabad LWO" }
    ]
  },
  {
    id: "GM-2026-0006", workerId: "WRK-008", workerName: "Kavita Thakur",
    isAnonymous: false, category: "Harassment",
    description: "Male supervisor makes uncomfortable comments to women workers. Two colleagues have complained before but nothing happened. Feeling unsafe at workplace.",
    district: "Bharuch", sector: "Factory",
    employerName: "Bharuch Chemicals Ltd", photoAttached: false,
    urgency: "High", preferredContact: "NGO Visit",
    status: "Under Review",
    ticketId: "GM-2026-0006",
    aiCategory: "Harassment",
    aiUrgencyScore: 9,
    aiRiskFactors: ["Workplace harassment", "Gender-based concern", "Repeat incidents", "Systemic issue"],
    aiSuggestedActions: ["Confidential inquiry required", "POSH committee involvement", "Immediate separation of complainant from supervisor"],
    aiCaseSummary: "Female factory worker reports pattern of gender harassment by supervisor. Previous complaints unresolved. POSH Act compliance review urgently needed.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-11", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-11T15:00:00Z", note: "Sensitive case - confidential" },
      { status: "Under Review", timestamp: "2025-12-11T17:00:00Z", note: "POSH team notified" }
    ]
  },
  {
    id: "GM-2026-0007", workerId: "WRK-021", workerName: "Munna Yadav",
    isAnonymous: false, category: "Missing safety equipment",
    description: "No safety shoes or gloves provided for tile cutting work. Cut my hand last week, no medical help given. Had to pay from own pocket for treatment.",
    district: "Ahmedabad", sector: "Construction",
    employerName: "Ahmedabad Tiles Co", photoAttached: true,
    urgency: "Medium", preferredContact: "Phone",
    status: "Resolved",
    ticketId: "GM-2026-0007",
    aiCategory: "Missing safety equipment",
    aiUrgencyScore: 6,
    aiRiskFactors: ["No PPE provided", "Worker injured", "Medical costs not covered by employer"],
    aiSuggestedActions: ["PPE provision compliance check", "Medical reimbursement claim", "Safety audit of site"],
    aiCaseSummary: "Construction worker injured due to absence of PPE. Medical costs not covered. Site safety audit recommended.",
    isInCriticalQueue: false,
    reportedAt: "2025-11-20", resolvedAt: "2025-12-01",
    statusHistory: [
      { status: "Submitted", timestamp: "2025-11-20T12:00:00Z", note: "Complaint received" },
      { status: "Under Review", timestamp: "2025-11-21T09:00:00Z", note: "Under review" },
      { status: "Assigned", timestamp: "2025-11-22T10:00:00Z", note: "Assigned to inspector" },
      { status: "Resolved", timestamp: "2025-12-01T15:00:00Z", note: "Employer issued PPE and paid medical bill" }
    ]
  },
  {
    id: "GM-2026-0008", workerId: "WRK-013", workerName: "Ajay Kumar",
    isAnonymous: false, category: "Unsafe workplace",
    description: "Chemical leak in storage area not properly fixed for 2 weeks. Workers getting headaches and breathing problems. Plant supervisor ignoring complaints.",
    district: "Bharuch", sector: "Factory",
    employerName: "ONGC Contractor", photoAttached: false,
    urgency: "Critical", preferredContact: "Phone",
    status: "Assigned",
    ticketId: "GM-2026-0008",
    aiCategory: "Unsafe workplace",
    aiUrgencyScore: 10,
    aiRiskFactors: ["Chemical leak", "Health symptoms in workers", "Systemic neglect", "HAZMAT concern"],
    aiSuggestedActions: ["IMMEDIATE site closure review", "Health assessment of workers", "GPCB notification", "Emergency response team deployment"],
    aiCaseSummary: "CRITICAL: Chemical leak at Bharuch factory causing worker health issues. 2-week unresolved hazard. Emergency inspection required immediately.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-13", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-13T09:30:00Z", note: "CRITICAL case flagged" },
      { status: "Under Review", timestamp: "2025-12-13T10:00:00Z", note: "Emergency team alerted" },
      { status: "Assigned", timestamp: "2025-12-13T11:00:00Z", note: "Assigned to Factory Inspector Bharuch" }
    ]
  },
  {
    id: "GM-2026-0009", workerId: "WRK-026", workerName: "Anonymous",
    isAnonymous: true, category: "Forced labor concern",
    description: "Contractor took our identity documents when we arrived. Saying they will return only after 2 years of work. We cannot leave. Feel like prisoners.",
    district: "Surat", sector: "Textile",
    employerName: "Withheld", photoAttached: false,
    urgency: "Critical", preferredContact: "Anonymous",
    status: "Under Review",
    ticketId: "GM-2026-0009",
    aiCategory: "Forced labor concern",
    aiUrgencyScore: 10,
    aiRiskFactors: ["Document confiscation", "Freedom of movement restricted", "Debt bondage pattern", "Trafficking indicators"],
    aiSuggestedActions: ["IMMEDIATE escalation to Anti-Trafficking Cell", "Coordination with police", "Emergency rescue assessment", "Document recovery process"],
    aiCaseSummary: "CRITICAL: Multiple textile workers report document confiscation by contractor. Freedom restricted. Forced labor indicators present. Immediate law enforcement involvement required.",
    isInCriticalQueue: true,
    reportedAt: "2025-12-14", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-14T20:00:00Z", note: "CRITICAL - Anti-trafficking protocol activated" },
      { status: "Under Review", timestamp: "2025-12-14T20:30:00Z", note: "Escalated to special cell" }
    ]
  },
  {
    id: "GM-2026-0010", workerId: "WRK-004", workerName: "Geeta Kumari",
    isAnonymous: false, category: "Non-payment or delayed wage",
    description: "Salary not paid for last month. Employer says will pay when business improves. I have two children and cannot pay rent.",
    district: "Ahmedabad", sector: "Domestic Work",
    employerName: "Private Household (confidential)", photoAttached: false,
    urgency: "Medium", preferredContact: "Phone",
    status: "Resolved",
    ticketId: "GM-2026-0010",
    aiCategory: "Non-payment or delayed wage",
    aiUrgencyScore: 6,
    aiRiskFactors: ["Salary delayed 1 month", "Domestic worker vulnerability", "Dependent children"],
    aiSuggestedActions: ["Contact domestic workers welfare program", "Mediation with employer", "Emergency assistance referral"],
    aiCaseSummary: "Domestic worker reports 1-month salary delay. Single caregiver with children. Mediation and emergency support recommended.",
    isInCriticalQueue: false,
    reportedAt: "2025-11-15", resolvedAt: "2025-11-28",
    statusHistory: [
      { status: "Submitted", timestamp: "2025-11-15T13:00:00Z", note: "Received" },
      { status: "Under Review", timestamp: "2025-11-16T09:00:00Z", note: "Mediation initiated" },
      { status: "Assigned", timestamp: "2025-11-17T10:00:00Z", note: "NGO counselor assigned" },
      { status: "Resolved", timestamp: "2025-11-28T14:00:00Z", note: "Salary paid after NGO mediation" }
    ]
  },
  {
    id: "GM-2026-0011", workerId: "WRK-022", workerName: "Rekha Prajapati",
    isAnonymous: false, category: "Contractor issue",
    description: "Promised accommodation by contractor but we are 8 people in a very small room with no ventilation. Drinking water is dirty. Health issues starting.",
    district: "Rajkot", sector: "Textile",
    employerName: "Rajkot Craft Industries", photoAttached: false,
    urgency: "Medium", preferredContact: "NGO Visit",
    status: "Assigned",
    ticketId: "GM-2026-0011",
    aiCategory: "Unsafe workplace",
    aiUrgencyScore: 7,
    aiRiskFactors: ["Overcrowded accommodation", "Poor water quality", "Health deterioration risk"],
    aiSuggestedActions: ["Accommodation inspection", "Water quality testing", "Contractor compliance notice"],
    aiCaseSummary: "8 textile workers in substandard contractor accommodation with contaminated water. Health risk. Inspector visit required.",
    isInCriticalQueue: false,
    reportedAt: "2025-12-09", resolvedAt: null,
    statusHistory: [
      { status: "Submitted", timestamp: "2025-12-09T11:00:00Z", note: "Received" },
      { status: "Under Review", timestamp: "2025-12-09T14:00:00Z", note: "Under review" },
      { status: "Assigned", timestamp: "2025-12-10T09:00:00Z", note: "Assigned to health inspector" }
    ]
  },
  {
    id: "GM-2026-0012", workerId: "WRK-009", workerName: "Birendra Singh",
    isAnonymous: false, category: "Other",
    description: "My employer is not willing to provide work experience certificate after 12 years. I need this to apply for BOCW benefits. HR is not responding.",
    district: "Surat", sector: "Diamond Polishing",
    employerName: "Kiran Gems Pvt Ltd", photoAttached: false,
    urgency: "Low", preferredContact: "Email",
    status: "Resolved",
    ticketId: "GM-2026-0012",
    aiCategory: "Contractor issue",
    aiUrgencyScore: 3,
    aiRiskFactors: ["Document denial", "Welfare access blocked"],
    aiSuggestedActions: ["Legal notice for experience certificate", "Labour Officer mediation", "BOCW Board direct application support"],
    aiCaseSummary: "Senior diamond worker denied work certificate needed for BOCW benefits. Administrative mediation recommended.",
    isInCriticalQueue: false,
    reportedAt: "2025-11-01", resolvedAt: "2025-11-20",
    statusHistory: [
      { status: "Submitted", timestamp: "2025-11-01T10:00:00Z", note: "Received" },
      { status: "Under Review", timestamp: "2025-11-03T09:00:00Z", note: "Under review" },
      { status: "Assigned", timestamp: "2025-11-05T10:00:00Z", note: "Assigned" },
      { status: "Resolved", timestamp: "2025-11-20T15:00:00Z", note: "Certificate issued after LWO intervention" }
    ]
  }
];

module.exports = { grievancesDb };
