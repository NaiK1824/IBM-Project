// Mock Wage Benchmarks and Reports Database
const wageBenchmarks = {
  "Construction": {
    "Ahmedabad": { helper: 400, mason: 550, electrician: 650, carpenter: 580, plumber: 620, painter: 480 },
    "Surat": { helper: 420, mason: 580, electrician: 680, carpenter: 600, plumber: 640, painter: 500 },
    "Vadodara": { helper: 380, mason: 520, electrician: 620, carpenter: 560, plumber: 600, painter: 460 },
    "Rajkot": { helper: 360, mason: 500, electrician: 600, carpenter: 540, plumber: 580, painter: 440 },
    "Bharuch": { helper: 390, mason: 540, electrician: 630, carpenter: 570, plumber: 610, painter: 470 }
  },
  "Textile": {
    "Ahmedabad": { helper: 340, weaver: 420, tailor: 460, embroidery: 400, dyeing: 380, quality: 440 },
    "Surat": { helper: 360, weaver: 440, tailor: 490, embroidery: 420, dyeing: 400, quality: 460 },
    "Vadodara": { helper: 320, weaver: 400, tailor: 440, embroidery: 380, dyeing: 360, quality: 420 },
    "Rajkot": { helper: 310, weaver: 390, tailor: 430, embroidery: 370, dyeing: 350, quality: 410 },
    "Bharuch": { helper: 330, weaver: 410, tailor: 450, embroidery: 390, dyeing: 370, quality: 430 }
  },
  "Diamond Polishing": {
    "Ahmedabad": { cleaner: 350, sorter: 400, polisher: 500, senior_polisher: 700, grader: 750, supervisor: 900 },
    "Surat": { cleaner: 380, sorter: 430, polisher: 550, senior_polisher: 750, grader: 800, supervisor: 950 },
    "Vadodara": { cleaner: 340, sorter: 390, polisher: 490, senior_polisher: 680, grader: 720, supervisor: 870 },
    "Rajkot": { cleaner: 330, sorter: 380, polisher: 480, senior_polisher: 660, grader: 700, supervisor: 850 },
    "Bharuch": { cleaner: 350, sorter: 400, polisher: 500, senior_polisher: 690, grader: 730, supervisor: 880 }
  },
  "Factory": {
    "Ahmedabad": { helper: 380, operator: 480, technician: 600, supervisor: 750, skilled_worker: 550, chemist: 700 },
    "Surat": { helper: 400, operator: 500, technician: 620, supervisor: 780, skilled_worker: 570, chemist: 720 },
    "Vadodara": { helper: 390, operator: 490, technician: 610, supervisor: 760, skilled_worker: 560, chemist: 710 },
    "Rajkot": { helper: 360, operator: 460, technician: 580, supervisor: 720, skilled_worker: 530, chemist: 680 },
    "Bharuch": { helper: 410, operator: 510, technician: 630, supervisor: 790, skilled_worker: 580, chemist: 730 }
  },
  "Domestic Work": {
    "Ahmedabad": { part_time: 250, full_time: 350, cook: 400, caretaker: 380, driver: 450 },
    "Surat": { part_time: 270, full_time: 370, cook: 420, caretaker: 400, driver: 470 },
    "Vadodara": { part_time: 240, full_time: 330, cook: 380, caretaker: 360, driver: 430 },
    "Rajkot": { part_time: 230, full_time: 320, cook: 370, caretaker: 350, driver: 420 },
    "Bharuch": { part_time: 250, full_time: 340, cook: 390, caretaker: 370, driver: 440 }
  }
};

const wageReports = [
  {
    id: "WGR-001", workerId: "WRK-001", sector: "Diamond Polishing", district: "Surat",
    jobRole: "polisher", dailyWage: 320, monthlyWage: 8500, workingHours: 12,
    overtimeHours: 3, paymentFrequency: "Monthly", paymentDelayed: true,
    wageDeduction: true, deductionReason: "Tools cost deducted without notice",
    reportedAt: "2025-12-01", status: "flagged", fairnessStatus: "Below Fair Range"
  },
  {
    id: "WGR-002", workerId: "WRK-002", sector: "Textile", district: "Ahmedabad",
    jobRole: "weaver", dailyWage: 420, monthlyWage: 11000, workingHours: 9,
    overtimeHours: 0, paymentFrequency: "Weekly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-25", status: "fair", fairnessStatus: "Fair"
  },
  {
    id: "WGR-003", workerId: "WRK-003", sector: "Construction", district: "Surat",
    jobRole: "mason", dailyWage: 350, monthlyWage: 9000, workingHours: 11,
    overtimeHours: 2, paymentFrequency: "Weekly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-12-03", status: "concern", fairnessStatus: "Below Fair Range"
  },
  {
    id: "WGR-004", workerId: "WRK-005", sector: "Factory", district: "Vadodara",
    jobRole: "operator", dailyWage: 500, monthlyWage: 13500, workingHours: 8,
    overtimeHours: 1, paymentFrequency: "Monthly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-20", status: "fair", fairnessStatus: "Fair"
  },
  {
    id: "WGR-005", workerId: "WRK-011", sector: "Construction", district: "Surat",
    jobRole: "helper", dailyWage: 220, monthlyWage: 5800, workingHours: 14,
    overtimeHours: 6, paymentFrequency: "Daily", paymentDelayed: true,
    wageDeduction: true, deductionReason: "Accommodation deduction - inflated",
    reportedAt: "2025-12-08", status: "exploitation", fairnessStatus: "Potential Wage Exploitation"
  },
  {
    id: "WGR-006", workerId: "WRK-006", sector: "Textile", district: "Surat",
    jobRole: "tailor", dailyWage: 490, monthlyWage: 13000, workingHours: 8,
    overtimeHours: 0, paymentFrequency: "Weekly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-18", status: "fair", fairnessStatus: "Fair"
  },
  {
    id: "WGR-007", workerId: "WRK-014", sector: "Diamond Polishing", district: "Surat",
    jobRole: "sorter", dailyWage: 280, monthlyWage: 7500, workingHours: 13,
    overtimeHours: 4, paymentFrequency: "Monthly", paymentDelayed: true,
    wageDeduction: true, deductionReason: "Unclear deductions",
    reportedAt: "2025-12-10", status: "exploitation", fairnessStatus: "Potential Wage Exploitation"
  },
  {
    id: "WGR-008", workerId: "WRK-007", sector: "Construction", district: "Rajkot",
    jobRole: "electrician", dailyWage: 650, monthlyWage: 17000, workingHours: 9,
    overtimeHours: 1, paymentFrequency: "Weekly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-12", status: "fair", fairnessStatus: "Fair"
  },
  {
    id: "WGR-009", workerId: "WRK-013", sector: "Factory", district: "Bharuch",
    jobRole: "skilled_worker", dailyWage: 420, monthlyWage: 11000, workingHours: 12,
    overtimeHours: 3, paymentFrequency: "Monthly", paymentDelayed: false,
    wageDeduction: true, deductionReason: "Uniform cost deducted",
    reportedAt: "2025-12-05", status: "concern", fairnessStatus: "Below Fair Range"
  },
  {
    id: "WGR-010", workerId: "WRK-016", sector: "Textile", district: "Ahmedabad",
    jobRole: "weaver", dailyWage: 280, monthlyWage: 7200, workingHours: 13,
    overtimeHours: 5, paymentFrequency: "Monthly", paymentDelayed: true,
    wageDeduction: true, deductionReason: "Multiple unclear deductions",
    reportedAt: "2025-12-12", status: "exploitation", fairnessStatus: "Potential Wage Exploitation"
  },
  {
    id: "WGR-011", workerId: "WRK-019", sector: "Diamond Polishing", district: "Surat",
    jobRole: "polisher", dailyWage: 380, monthlyWage: 10000, workingHours: 10,
    overtimeHours: 2, paymentFrequency: "Weekly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-28", status: "concern", fairnessStatus: "Below Fair Range"
  },
  {
    id: "WGR-012", workerId: "WRK-021", sector: "Construction", district: "Ahmedabad",
    jobRole: "helper", dailyWage: 290, monthlyWage: 7500, workingHours: 10,
    overtimeHours: 1, paymentFrequency: "Daily", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-12-14", status: "concern", fairnessStatus: "Below Fair Range"
  },
  {
    id: "WGR-013", workerId: "WRK-023", sector: "Construction", district: "Surat",
    jobRole: "carpenter", dailyWage: 610, monthlyWage: 16000, workingHours: 9,
    overtimeHours: 0, paymentFrequency: "Weekly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-10", status: "fair", fairnessStatus: "Fair"
  },
  {
    id: "WGR-014", workerId: "WRK-025", sector: "Factory", district: "Bharuch",
    jobRole: "operator", dailyWage: 550, monthlyWage: 14500, workingHours: 8,
    overtimeHours: 0, paymentFrequency: "Monthly", paymentDelayed: false,
    wageDeduction: false, deductionReason: null,
    reportedAt: "2025-11-05", status: "fair", fairnessStatus: "Fair"
  },
  {
    id: "WGR-015", workerId: "WRK-029", sector: "Diamond Polishing", district: "Surat",
    jobRole: "cleaner", dailyWage: 240, monthlyWage: 6200, workingHours: 14,
    overtimeHours: 5, paymentFrequency: "Monthly", paymentDelayed: true,
    wageDeduction: true, deductionReason: "Room + food deducted - excessive",
    reportedAt: "2025-12-15", status: "exploitation", fairnessStatus: "Potential Wage Exploitation"
  }
];

let wageReportsDb = [...wageReports];

module.exports = { wageBenchmarks, wageReportsDb };
