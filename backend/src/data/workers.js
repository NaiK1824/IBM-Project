// Mock Worker Database - Replace with IBM Cloudant or PostgreSQL in production
const { v4: uuidv4 } = require('uuid');

const workers = [
  {
    id: "WRK-001", name: "Ramesh Kumar", mobile: "XXXXXXXX01", age: 28, ageGroup: "25-35",
    gender: "Male", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Diamond Polishing",
    skills: ["Diamond cutting", "Polishing", "Quality inspection"],
    skillsRaw: "I do diamond cutting and polishing work, 4 years experience in Surat factories",
    experience: "4 years", dailyWage: 450, monthlyWage: 12000,
    employerName: "Shree Diamonds Pvt Ltd", hasDocuments: true, seekingJob: false,
    lat: 21.18 + Math.random()*0.1, lng: 72.83 + Math.random()*0.1,
    registeredAt: "2025-11-15", status: "active", anonymizedId: "WRK-A001"
  },
  {
    id: "WRK-002", name: "Sunita Devi", mobile: "XXXXXXXX02", age: 34, ageGroup: "25-35",
    gender: "Female", homeState: "Bihar", language: "Hindi",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Textile",
    skills: ["Weaving", "Embroidery", "Fabric cutting"],
    skillsRaw: "Weaving and embroidery work, saree making, 6 years experience",
    experience: "6 years", dailyWage: 320, monthlyWage: 8500,
    employerName: "Ahmedabad Textile Mills", hasDocuments: true, seekingJob: false,
    lat: 23.02 + Math.random()*0.1, lng: 72.57 + Math.random()*0.1,
    registeredAt: "2025-10-20", status: "active", anonymizedId: "WRK-A002"
  },
  {
    id: "WRK-003", name: "Manoj Oraon", mobile: "XXXXXXXX03", age: 22, ageGroup: "18-25",
    gender: "Male", homeState: "Odisha", language: "Odia",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Construction",
    skills: ["Masonry", "Shuttering", "Basic plumbing"],
    skillsRaw: "Construction work - masonry and shuttering, 2 years",
    experience: "2 years", dailyWage: 400, monthlyWage: 10000,
    employerName: "Mehta Construction Co", hasDocuments: false, seekingJob: true,
    lat: 21.20 + Math.random()*0.1, lng: 72.84 + Math.random()*0.1,
    registeredAt: "2025-12-01", status: "active", anonymizedId: "WRK-A003"
  },
  {
    id: "WRK-004", name: "Geeta Kumari", mobile: "XXXXXXXX04", age: 27, ageGroup: "25-35",
    gender: "Female", homeState: "Rajasthan", language: "Hindi",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Domestic Work",
    skills: ["Cooking", "Housekeeping", "Child care"],
    skillsRaw: "Household work - cooking, cleaning, childcare 3 years",
    experience: "3 years", dailyWage: 250, monthlyWage: 6500,
    employerName: "Private Household", hasDocuments: true, seekingJob: false,
    lat: 23.04 + Math.random()*0.1, lng: 72.60 + Math.random()*0.1,
    registeredAt: "2025-11-05", status: "active", anonymizedId: "WRK-A004"
  },
  {
    id: "WRK-005", name: "Santosh Paswan", mobile: "XXXXXXXX05", age: 35, ageGroup: "35-45",
    gender: "Male", homeState: "Bihar", language: "Hindi",
    currentDistrict: "Vadodara", currentCity: "Vadodara", sector: "Factory",
    skills: ["Machine operation", "Quality control", "Packaging"],
    skillsRaw: "Factory work - machine operator 7 years, plastic and rubber factory",
    experience: "7 years", dailyWage: 480, monthlyWage: 13000,
    employerName: "Vadodara Plastics Ltd", hasDocuments: true, seekingJob: false,
    lat: 22.30 + Math.random()*0.1, lng: 73.18 + Math.random()*0.1,
    registeredAt: "2025-09-15", status: "active", anonymizedId: "WRK-A005"
  },
  {
    id: "WRK-006", name: "Pushpa Nishad", mobile: "XXXXXXXX06", age: 30, ageGroup: "25-35",
    gender: "Female", homeState: "Madhya Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Textile",
    skills: ["Stitching", "Tailoring", "Zari work"],
    skillsRaw: "Tailoring and stitching, zari embroidery work 5 years",
    experience: "5 years", dailyWage: 350, monthlyWage: 9000,
    employerName: "Surat Fabrics Co", hasDocuments: true, seekingJob: false,
    lat: 21.17 + Math.random()*0.1, lng: 72.81 + Math.random()*0.1,
    registeredAt: "2025-11-20", status: "active", anonymizedId: "WRK-A006"
  },
  {
    id: "WRK-007", name: "Dilip Mehta", mobile: "XXXXXXXX07", age: 40, ageGroup: "35-45",
    gender: "Male", homeState: "Maharashtra", language: "Marathi",
    currentDistrict: "Rajkot", currentCity: "Rajkot", sector: "Construction",
    skills: ["Electrical work", "Wiring", "Panel installation"],
    skillsRaw: "Electrician 10 years, wiring and panel installation",
    experience: "10 years", dailyWage: 600, monthlyWage: 16000,
    employerName: "Rajkot Builders", hasDocuments: true, seekingJob: false,
    lat: 22.30 + Math.random()*0.1, lng: 70.80 + Math.random()*0.1,
    registeredAt: "2025-08-10", status: "active", anonymizedId: "WRK-A007"
  },
  {
    id: "WRK-008", name: "Kavita Thakur", mobile: "XXXXXXXX08", age: 24, ageGroup: "18-25",
    gender: "Female", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Bharuch", currentCity: "Bharuch", sector: "Factory",
    skills: ["Chemical handling", "Lab testing", "Safety compliance"],
    skillsRaw: "Chemical factory work, lab assistant 1.5 years",
    experience: "1.5 years", dailyWage: 380, monthlyWage: 10000,
    employerName: "Bharuch Chemicals Ltd", hasDocuments: false, seekingJob: true,
    lat: 21.70 + Math.random()*0.1, lng: 73.00 + Math.random()*0.1,
    registeredAt: "2025-12-10", status: "active", anonymizedId: "WRK-A008"
  },
  {
    id: "WRK-009", name: "Birendra Singh", mobile: "XXXXXXXX09", age: 45, ageGroup: "45+",
    gender: "Male", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Diamond Polishing",
    skills: ["Diamond polishing", "Grading", "Tool maintenance"],
    skillsRaw: "Senior diamond polisher, 15 years, grading and supervision",
    experience: "15 years", dailyWage: 700, monthlyWage: 18500,
    employerName: "Kiran Gems Pvt Ltd", hasDocuments: true, seekingJob: false,
    lat: 21.19 + Math.random()*0.1, lng: 72.82 + Math.random()*0.1,
    registeredAt: "2025-10-05", status: "active", anonymizedId: "WRK-A009"
  },
  {
    id: "WRK-010", name: "Anita Mandal", mobile: "XXXXXXXX10", age: 32, ageGroup: "25-35",
    gender: "Female", homeState: "Odisha", language: "Odia",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Textile",
    skills: ["Power loom operation", "Thread setting", "Quality check"],
    skillsRaw: "Power loom operator 6 years, textile factory",
    experience: "6 years", dailyWage: 340, monthlyWage: 9000,
    employerName: "Ahmedabad Weave House", hasDocuments: true, seekingJob: false,
    lat: 23.01 + Math.random()*0.1, lng: 72.58 + Math.random()*0.1,
    registeredAt: "2025-11-10", status: "active", anonymizedId: "WRK-A010"
  },
  {
    id: "WRK-011", name: "Raju Yadav", mobile: "XXXXXXXX11", age: 19, ageGroup: "18-25",
    gender: "Male", homeState: "Bihar", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Construction",
    skills: ["Helper", "Material lifting", "Scaffolding"],
    skillsRaw: "Construction helper, new worker 6 months",
    experience: "6 months", dailyWage: 280, monthlyWage: 7000,
    employerName: "Patel Construction", hasDocuments: false, seekingJob: true,
    lat: 21.21 + Math.random()*0.1, lng: 72.85 + Math.random()*0.1,
    registeredAt: "2025-12-05", status: "active", anonymizedId: "WRK-A011"
  },
  {
    id: "WRK-012", name: "Meena Verma", mobile: "XXXXXXXX12", age: 38, ageGroup: "35-45",
    gender: "Female", homeState: "Rajasthan", language: "Hindi",
    currentDistrict: "Vadodara", currentCity: "Vadodara", sector: "Domestic Work",
    skills: ["Cooking", "Elderly care", "Cleaning"],
    skillsRaw: "Domestic helper 8 years, cooking and elderly care",
    experience: "8 years", dailyWage: 300, monthlyWage: 7800,
    employerName: "Private Household", hasDocuments: true, seekingJob: false,
    lat: 22.31 + Math.random()*0.1, lng: 73.19 + Math.random()*0.1,
    registeredAt: "2025-09-20", status: "active", anonymizedId: "WRK-A012"
  },
  {
    id: "WRK-013", name: "Ajay Kumar", mobile: "XXXXXXXX13", age: 26, ageGroup: "25-35",
    gender: "Male", homeState: "Madhya Pradesh", language: "Hindi",
    currentDistrict: "Bharuch", currentCity: "Bharuch", sector: "Factory",
    skills: ["Welding", "Fitting", "Safety equipment use"],
    skillsRaw: "Welder and fitter 3 years, oil and chemical plant experience",
    experience: "3 years", dailyWage: 500, monthlyWage: 13500,
    employerName: "ONGC Contractor", hasDocuments: true, seekingJob: false,
    lat: 21.71 + Math.random()*0.1, lng: 73.01 + Math.random()*0.1,
    registeredAt: "2025-10-30", status: "active", anonymizedId: "WRK-A013"
  },
  {
    id: "WRK-014", name: "Rani Chauhan", mobile: "XXXXXXXX14", age: 21, ageGroup: "18-25",
    gender: "Female", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Diamond Polishing",
    skills: ["Diamond sorting", "Cleaning", "Packaging"],
    skillsRaw: "Diamond sorting and cleaning 1.5 years",
    experience: "1.5 years", dailyWage: 350, monthlyWage: 9000,
    employerName: "Shree Diamonds Pvt Ltd", hasDocuments: true, seekingJob: false,
    lat: 21.18 + Math.random()*0.1, lng: 72.83 + Math.random()*0.1,
    registeredAt: "2025-11-25", status: "active", anonymizedId: "WRK-A014"
  },
  {
    id: "WRK-015", name: "Suresh Patel", mobile: "XXXXXXXX15", age: 50, ageGroup: "45+",
    gender: "Male", homeState: "Maharashtra", language: "Marathi",
    currentDistrict: "Rajkot", currentCity: "Rajkot", sector: "Construction",
    skills: ["Plumbing", "Pipe fitting", "Maintenance"],
    skillsRaw: "Master plumber 20 years, commercial and residential",
    experience: "20 years", dailyWage: 650, monthlyWage: 17000,
    employerName: "Rajkot Infrastructure Co", hasDocuments: true, seekingJob: false,
    lat: 22.29 + Math.random()*0.1, lng: 70.79 + Math.random()*0.1,
    registeredAt: "2025-08-20", status: "active", anonymizedId: "WRK-A015"
  },
  {
    id: "WRK-016", name: "Champa Devi", mobile: "XXXXXXXX16", age: 29, ageGroup: "25-35",
    gender: "Female", homeState: "Bihar", language: "Hindi",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Textile",
    skills: ["Saree weaving", "Hand loom", "Dyeing"],
    skillsRaw: "Handloom saree weaving and dyeing 5 years",
    experience: "5 years", dailyWage: 310, monthlyWage: 8200,
    employerName: "Heritage Textiles", hasDocuments: false, seekingJob: true,
    lat: 23.03 + Math.random()*0.1, lng: 72.59 + Math.random()*0.1,
    registeredAt: "2025-12-02", status: "active", anonymizedId: "WRK-A016"
  },
  {
    id: "WRK-017", name: "Vijay Nayak", mobile: "XXXXXXXX17", age: 33, ageGroup: "25-35",
    gender: "Male", homeState: "Odisha", language: "Odia",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Construction",
    skills: ["Painting", "Waterproofing", "Surface preparation"],
    skillsRaw: "Painter and waterproofing specialist 6 years",
    experience: "6 years", dailyWage: 420, monthlyWage: 11000,
    employerName: "Surat Painters Guild", hasDocuments: true, seekingJob: false,
    lat: 21.22 + Math.random()*0.1, lng: 72.86 + Math.random()*0.1,
    registeredAt: "2025-10-15", status: "active", anonymizedId: "WRK-A017"
  },
  {
    id: "WRK-018", name: "Lalita Singh", mobile: "XXXXXXXX18", age: 42, ageGroup: "35-45",
    gender: "Female", homeState: "Madhya Pradesh", language: "Hindi",
    currentDistrict: "Vadodara", currentCity: "Vadodara", sector: "Factory",
    skills: ["Packaging", "Sorting", "Inventory"],
    skillsRaw: "Packaging and sorting work 9 years, pharmaceutical factory",
    experience: "9 years", dailyWage: 360, monthlyWage: 9500,
    employerName: "Vadodara Pharma Ltd", hasDocuments: true, seekingJob: false,
    lat: 22.32 + Math.random()*0.1, lng: 73.20 + Math.random()*0.1,
    registeredAt: "2025-09-10", status: "active", anonymizedId: "WRK-A018"
  },
  {
    id: "WRK-019", name: "Deepak Kushwaha", mobile: "XXXXXXXX19", age: 23, ageGroup: "18-25",
    gender: "Male", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Diamond Polishing",
    skills: ["Diamond polishing", "Wheel maintenance"],
    skillsRaw: "Diamond polisher trainee 1 year experience",
    experience: "1 year", dailyWage: 320, monthlyWage: 8500,
    employerName: "Hira Gems Co", hasDocuments: false, seekingJob: true,
    lat: 21.19 + Math.random()*0.1, lng: 72.81 + Math.random()*0.1,
    registeredAt: "2025-12-08", status: "active", anonymizedId: "WRK-A019"
  },
  {
    id: "WRK-020", name: "Sarita Barua", mobile: "XXXXXXXX20", age: 31, ageGroup: "25-35",
    gender: "Female", homeState: "Odisha", language: "Odia",
    currentDistrict: "Bharuch", currentCity: "Bharuch", sector: "Factory",
    skills: ["Data entry", "Computer operation", "Filing"],
    skillsRaw: "Office and data entry work 4 years",
    experience: "4 years", dailyWage: 400, monthlyWage: 11000,
    employerName: "Bharuch Export House", hasDocuments: true, seekingJob: false,
    lat: 21.72 + Math.random()*0.1, lng: 73.02 + Math.random()*0.1,
    registeredAt: "2025-11-01", status: "active", anonymizedId: "WRK-A020"
  },
  {
    id: "WRK-021", name: "Munna Yadav", mobile: "XXXXXXXX21", age: 20, ageGroup: "18-25",
    gender: "Male", homeState: "Bihar", language: "Hindi",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Construction",
    skills: ["Helper", "Tiling", "Grout work"],
    skillsRaw: "Tile helper and grout work 1 year",
    experience: "1 year", dailyWage: 300, monthlyWage: 8000,
    employerName: "Ahmedabad Tiles Co", hasDocuments: false, seekingJob: true,
    lat: 23.05 + Math.random()*0.1, lng: 72.61 + Math.random()*0.1,
    registeredAt: "2025-12-12", status: "active", anonymizedId: "WRK-A021"
  },
  {
    id: "WRK-022", name: "Rekha Prajapati", mobile: "XXXXXXXX22", age: 36, ageGroup: "35-45",
    gender: "Female", homeState: "Rajasthan", language: "Hindi",
    currentDistrict: "Rajkot", currentCity: "Rajkot", sector: "Textile",
    skills: ["Block printing", "Fabric dyeing", "Pattern making"],
    skillsRaw: "Block printing and dyeing work 8 years Rajasthan and Gujarat",
    experience: "8 years", dailyWage: 380, monthlyWage: 10000,
    employerName: "Rajkot Craft Industries", hasDocuments: true, seekingJob: false,
    lat: 22.31 + Math.random()*0.1, lng: 70.81 + Math.random()*0.1,
    registeredAt: "2025-10-25", status: "active", anonymizedId: "WRK-A022"
  },
  {
    id: "WRK-023", name: "Harish Tiwari", mobile: "XXXXXXXX23", age: 47, ageGroup: "45+",
    gender: "Male", homeState: "Madhya Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Construction",
    skills: ["Carpentry", "Furniture making", "Wood work"],
    skillsRaw: "Carpenter 18 years, furniture and site carpentry",
    experience: "18 years", dailyWage: 580, monthlyWage: 15000,
    employerName: "Surat Interiors Ltd", hasDocuments: true, seekingJob: false,
    lat: 21.20 + Math.random()*0.1, lng: 72.83 + Math.random()*0.1,
    registeredAt: "2025-09-05", status: "active", anonymizedId: "WRK-A023"
  },
  {
    id: "WRK-024", name: "Saroj Kumari", mobile: "XXXXXXXX24", age: 25, ageGroup: "25-35",
    gender: "Female", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Domestic Work",
    skills: ["Cooking", "Cleaning", "Washing"],
    skillsRaw: "Part-time domestic worker 2 years",
    experience: "2 years", dailyWage: 220, monthlyWage: 5800,
    employerName: "Private Household", hasDocuments: true, seekingJob: true,
    lat: 23.02 + Math.random()*0.1, lng: 72.56 + Math.random()*0.1,
    registeredAt: "2025-12-03", status: "active", anonymizedId: "WRK-A024"
  },
  {
    id: "WRK-025", name: "Pradeep Kewat", mobile: "XXXXXXXX25", age: 29, ageGroup: "25-35",
    gender: "Male", homeState: "Madhya Pradesh", language: "Hindi",
    currentDistrict: "Bharuch", currentCity: "Bharuch", sector: "Factory",
    skills: ["Chemical loading", "Forklift", "Safety"],
    skillsRaw: "Chemical plant loader and forklift operator 4 years",
    experience: "4 years", dailyWage: 520, monthlyWage: 14000,
    employerName: "Gujarat Chemicals Corp", hasDocuments: true, seekingJob: false,
    lat: 21.73 + Math.random()*0.1, lng: 73.03 + Math.random()*0.1,
    registeredAt: "2025-10-08", status: "active", anonymizedId: "WRK-A025"
  },
  {
    id: "WRK-026", name: "Babita Soren", mobile: "XXXXXXXX26", age: 26, ageGroup: "25-35",
    gender: "Female", homeState: "Odisha", language: "Odia",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Textile",
    skills: ["Stitching", "Embroidery", "Finishing"],
    skillsRaw: "Garment stitching and finishing 3 years Surat textile",
    experience: "3 years", dailyWage: 330, monthlyWage: 8700,
    employerName: "Global Garments Surat", hasDocuments: false, seekingJob: true,
    lat: 21.16 + Math.random()*0.1, lng: 72.82 + Math.random()*0.1,
    registeredAt: "2025-12-06", status: "active", anonymizedId: "WRK-A026"
  },
  {
    id: "WRK-027", name: "Ramakant Dubey", mobile: "XXXXXXXX27", age: 43, ageGroup: "35-45",
    gender: "Male", homeState: "Uttar Pradesh", language: "Hindi",
    currentDistrict: "Vadodara", currentCity: "Vadodara", sector: "Construction",
    skills: ["Bar bending", "Steel reinforcement", "Structural work"],
    skillsRaw: "Bar bender and structural steel worker 12 years",
    experience: "12 years", dailyWage: 540, monthlyWage: 14500,
    employerName: "Vadodara Construction Ltd", hasDocuments: true, seekingJob: false,
    lat: 22.33 + Math.random()*0.1, lng: 73.21 + Math.random()*0.1,
    registeredAt: "2025-09-25", status: "active", anonymizedId: "WRK-A027"
  },
  {
    id: "WRK-028", name: "Nirmala Bhoi", mobile: "XXXXXXXX28", age: 37, ageGroup: "35-45",
    gender: "Female", homeState: "Odisha", language: "Odia",
    currentDistrict: "Ahmedabad", currentCity: "Ahmedabad", sector: "Factory",
    skills: ["Machine operation", "Quality check", "Packing"],
    skillsRaw: "Machine operator quality checker 7 years FMCG factory",
    experience: "7 years", dailyWage: 420, monthlyWage: 11200,
    employerName: "Ahmedabad FMCG Plant", hasDocuments: true, seekingJob: false,
    lat: 23.00 + Math.random()*0.1, lng: 72.55 + Math.random()*0.1,
    registeredAt: "2025-10-12", status: "active", anonymizedId: "WRK-A028"
  },
  {
    id: "WRK-029", name: "Shyam Baiga", mobile: "XXXXXXXX29", age: 18, ageGroup: "18-25",
    gender: "Male", homeState: "Madhya Pradesh", language: "Hindi",
    currentDistrict: "Surat", currentCity: "Surat", sector: "Diamond Polishing",
    skills: ["Diamond cleaning", "Basic polishing"],
    skillsRaw: "New diamond polishing trainee 6 months",
    experience: "6 months", dailyWage: 280, monthlyWage: 7500,
    employerName: "Surat Diamond Center", hasDocuments: false, seekingJob: false,
    lat: 21.21 + Math.random()*0.1, lng: 72.84 + Math.random()*0.1,
    registeredAt: "2025-12-15", status: "active", anonymizedId: "WRK-A029"
  },
  {
    id: "WRK-030", name: "Kamla Devi", mobile: "XXXXXXXX30", age: 44, ageGroup: "35-45",
    gender: "Female", homeState: "Bihar", language: "Hindi",
    currentDistrict: "Rajkot", currentCity: "Rajkot", sector: "Domestic Work",
    skills: ["Cooking", "Childcare", "Cleaning", "Laundry"],
    skillsRaw: "Full-time domestic helper 12 years Gujarat",
    experience: "12 years", dailyWage: 350, monthlyWage: 9200,
    employerName: "Private Household", hasDocuments: true, seekingJob: false,
    lat: 22.28 + Math.random()*0.1, lng: 70.78 + Math.random()*0.1,
    registeredAt: "2025-08-30", status: "active", anonymizedId: "WRK-A030"
  }
];

let workersDb = [...workers];

module.exports = { workersDb };
