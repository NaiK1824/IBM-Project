// Mock Welfare Schemes Database
const schemes = [
  {
    id: "SCH-001",
    name: "e-Shram Registration",
    nameHindi: "ई-श्रम पंजीकरण",
    nameGujarati: "ઈ-શ્રમ નોંધણી",
    category: "Registration & Identity",
    description: "National database for unorganized sector workers. Provides UAN card and access to government welfare benefits.",
    eligibility: {
      ageMin: 16, ageMax: 59,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Male", "Female", "Other"],
      documentRequired: ["Aadhaar Card", "Bank Account"],
      incomeLimit: 15000 // monthly
    },
    benefits: ["Unique UAN card", "Rs 2 lakh accident insurance", "Access to welfare schemes", "Digital identity"],
    documents: ["Aadhaar Card", "Bank account details", "Mobile number"],
    nextSteps: "Visit eshram.gov.in or Common Service Centre (CSC). Registration is free.",
    contactInfo: "Helpline: 14434",
    priority: "High"
  },
  {
    id: "SCH-002",
    name: "Building & Other Construction Workers (BOCW) Welfare Board",
    nameHindi: "BOCW कल्याण बोर्ड",
    nameGujarati: "BOCW કલ્યાણ બોર્ડ",
    category: "Construction Workers",
    description: "Welfare benefits for construction workers including education, housing, and medical assistance.",
    eligibility: {
      ageMin: 18, ageMax: 60,
      sectors: ["Construction"],
      genders: ["Male", "Female", "Other"],
      documentRequired: ["Aadhaar", "Work certificate"],
      incomeLimit: 20000
    },
    benefits: ["Pension", "Medical assistance", "Housing loan", "Education for children", "Maternity benefit", "Funeral assistance"],
    documents: ["Aadhaar Card", "Work certificate from contractor", "Bank passbook", "2 passport photos"],
    nextSteps: "Register with Gujarat Building and Other Construction Workers Welfare Board. Visit district labor office.",
    contactInfo: "Gujarat BOCW Board: 079-23254455",
    priority: "High"
  },
  {
    id: "SCH-003",
    name: "Ayushman Bharat / PM-JAY",
    nameHindi: "आयुष्मान भारत / PM-JAY",
    nameGujarati: "આયુષ્માન ભારત / PM-JAY",
    category: "Health Insurance",
    description: "Health insurance coverage of Rs 5 lakh per family per year for secondary and tertiary hospitalization.",
    eligibility: {
      ageMin: 0, ageMax: 99,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Male", "Female", "Other"],
      documentRequired: ["Aadhaar", "Ration Card or BPL status"],
      incomeLimit: 10000
    },
    benefits: ["Rs 5 lakh health cover per family", "Cashless treatment at empaneled hospitals", "Pre and post hospitalization cover"],
    documents: ["Aadhaar Card", "Ration Card", "Income proof (if required)"],
    nextSteps: "Check eligibility at pmjay.gov.in. Visit nearest empaneled hospital or CSC.",
    contactInfo: "PM-JAY Helpline: 14555",
    priority: "High"
  },
  {
    id: "SCH-004",
    name: "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    nameHindi: "प्रधानमंत्री सुरक्षा बीमा योजना",
    nameGujarati: "પ્રધાનમંત્રી સુરક્ષા વીમા યોજના",
    category: "Accident Insurance",
    description: "Accidental death and disability insurance coverage at just Rs 20 per year.",
    eligibility: {
      ageMin: 18, ageMax: 70,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Male", "Female", "Other"],
      documentRequired: ["Bank Account with auto-debit", "Aadhaar"],
      incomeLimit: 999999
    },
    benefits: ["Rs 2 lakh for accidental death", "Rs 1 lakh for partial disability", "Only Rs 20/year premium"],
    documents: ["Bank account", "Aadhaar Card"],
    nextSteps: "Enroll via bank or Jan Dhan account. Authorize Rs 20 auto-debit.",
    contactInfo: "Bank branch or Jan Suraksha portal: jansuraksha.gov.in",
    priority: "High"
  },
  {
    id: "SCH-005",
    name: "Public Distribution System (PDS) / Ration Card",
    nameHindi: "सार्वजनिक वितरण प्रणाली / राशन कार्ड",
    nameGujarati: "જાહેર વિતરણ પ્રણાળી / રેશન કાર્ડ",
    category: "Food Security",
    description: "Subsidized food grains (rice, wheat, pulses) for low-income and migrant workers.",
    eligibility: {
      ageMin: 0, ageMax: 99,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Male", "Female", "Other"],
      documentRequired: ["Aadhaar", "Address proof (local/domicile)"],
      incomeLimit: 10000
    },
    benefits: ["Subsidized rice at Rs 1-3/kg", "Subsidized wheat", "Pulses and oil at reduced rates"],
    documents: ["Aadhaar Card", "Local address proof or employer letter", "Income certificate"],
    nextSteps: "Apply at local ration office or food department. Migrants may use One Nation One Ration Card (ONORC).",
    contactInfo: "National Food Helpline: 1967",
    priority: "Medium"
  },
  {
    id: "SCH-006",
    name: "Maternity Benefit & Pradhan Mantri Matru Vandana Yojana",
    nameHindi: "मातृत्व लाभ और PM मातृ वंदना योजना",
    nameGujarati: "માતૃત્વ લાભ અને PM માતૃ વંદના યોજના",
    category: "Maternity & Women",
    description: "Cash assistance of Rs 6000 for first child to promote safe delivery and nutrition.",
    eligibility: {
      ageMin: 18, ageMax: 45,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Female"],
      documentRequired: ["Aadhaar", "MCP Card (Maternity Child Protection)", "Bank Account"],
      incomeLimit: 15000
    },
    benefits: ["Rs 6000 cash benefit in installments", "Nutrition and health support", "Paid leave support"],
    documents: ["Aadhaar Card", "MCP Card from ANM/Health center", "Bank account", "Pregnancy registration proof"],
    nextSteps: "Register at nearest Anganwadi Centre or health sub-centre. Complete 3 installments.",
    contactInfo: "Women & Child Development Ministry: 011-23386661",
    priority: "High"
  },
  {
    id: "SCH-007",
    name: "Skill Development & PMKVY Training",
    nameHindi: "कौशल विकास और PMKVY प्रशिक्षण",
    nameGujarati: "કૌશલ્ય વિકાસ અને PMKVY પ્રશિક્ષણ",
    category: "Skill & Employment",
    description: "Free skill training and certification under Pradhan Mantri Kaushal Vikas Yojana.",
    eligibility: {
      ageMin: 15, ageMax: 45,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Male", "Female", "Other"],
      documentRequired: ["Aadhaar", "Education certificate (any level)"],
      incomeLimit: 999999
    },
    benefits: ["Free skill training", "Certificate recognized by industry", "Rs 500 stipend during training", "Job placement support"],
    documents: ["Aadhaar Card", "Any educational certificate", "Bank account for stipend"],
    nextSteps: "Find nearest PMKVY training center at pmkvyofficial.org or contact Skill India portal.",
    contactInfo: "Skill India: 18001239626",
    priority: "Medium"
  },
  {
    id: "SCH-008",
    name: "Labour Helpline & Legal Aid (Shram Suvidha)",
    nameHindi: "श्रम सहायता और कानूनी सहायता",
    nameGujarati: "શ્રમ સહાય અને કાનૂની સહાય",
    category: "Grievance & Legal",
    description: "Government labor helpline for complaints about wage theft, unsafe conditions, and employer disputes.",
    eligibility: {
      ageMin: 14, ageMax: 99,
      sectors: ["Construction", "Textile", "Diamond Polishing", "Factory", "Domestic Work", "Other"],
      genders: ["Male", "Female", "Other"],
      documentRequired: [],
      incomeLimit: 999999
    },
    benefits: ["Free legal consultation", "Complaint filing support", "Mediation with employer", "Emergency helpline"],
    documents: ["No documents required to call helpline"],
    nextSteps: "Call 1800-11-6666 (free) or visit Shram Suvidha portal at labour.gov.in",
    contactInfo: "National Labour Helpline: 1800-11-6666 | Shram Suvidha: 14747",
    priority: "High"
  }
];

module.exports = { schemes };
