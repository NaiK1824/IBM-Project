const express = require('express');
const router = express.Router();
const { wageBenchmarks, wageReportsDb } = require('../data/wageData');
const { analyzeWageFairness } = require('../services/graniteService');

// GET all wage reports (anonymized)
router.get('/', (req, res) => {
  const { district, sector, status } = req.query;
  let results = [...wageReportsDb];
  if (district) results = results.filter(w => w.district === district);
  if (sector) results = results.filter(w => w.sector === sector);
  if (status) results = results.filter(w => w.status === status);
  const anonymized = results.map(r => ({ ...r, workerId: r.workerId.replace(/\d/, 'X') }));
  res.json({ success: true, data: anonymized, total: anonymized.length });
});

// GET wage benchmarks
router.get('/benchmarks', (req, res) => {
  res.json({ success: true, data: wageBenchmarks });
});

// GET wage stats for dashboard charts
router.get('/stats', (req, res) => {
  const byStatus = wageReportsDb.reduce((acc, r) => {
    acc[r.fairnessStatus] = (acc[r.fairnessStatus] || 0) + 1;
    return acc;
  }, {});
  const byDistrict = {};
  const byDistrictAvg = {};
  wageReportsDb.forEach(r => {
    if (!byDistrict[r.district]) byDistrict[r.district] = { total: 0, sum: 0, concerns: 0 };
    byDistrict[r.district].total++;
    byDistrict[r.district].sum += r.dailyWage;
    if (r.fairnessStatus !== 'Fair') byDistrict[r.district].concerns++;
  });
  Object.entries(byDistrict).forEach(([d, v]) => {
    byDistrictAvg[d] = { avgWage: Math.round(v.sum / v.total), concerns: v.concerns, total: v.total };
  });

  // Build sector avg vs benchmark
  const sectorComparison = {};
  ['Construction','Textile','Diamond Polishing','Factory','Domestic Work'].forEach(sector => {
    const reports = wageReportsDb.filter(r => r.sector === sector);
    if (reports.length) {
      const avgReported = Math.round(reports.reduce((a, r) => a + r.dailyWage, 0) / reports.length);
      const allBench = [];
      Object.values(wageBenchmarks[sector] || {}).forEach(d => Object.values(d).forEach(v => allBench.push(v)));
      const avgBench = allBench.length ? Math.round(allBench.reduce((a,b)=>a+b,0)/allBench.length) : 400;
      sectorComparison[sector] = { avgReported, avgBenchmark: avgBench };
    }
  });

  res.json({ success: true, data: { byStatus, byDistrictAvg, sectorComparison, total: wageReportsDb.length } });
});

// POST submit wage report + get AI analysis
router.post('/analyze', async (req, res) => {
  try {
    const wageReport = req.body;
    if (!wageReport.sector || !wageReport.district || !wageReport.dailyWage) {
      return res.status(400).json({ success: false, message: 'sector, district, and dailyWage are required' });
    }
    const analysis = await analyzeWageFairness(wageReport, wageBenchmarks);

    // Save report
    const newReport = {
      id: `WGR-${String(wageReportsDb.length + 1).padStart(3, '0')}`,
      ...wageReport,
      dailyWage: parseInt(wageReport.dailyWage),
      monthlyWage: parseInt(wageReport.monthlyWage) || parseInt(wageReport.dailyWage) * 26,
      reportedAt: new Date().toISOString().split('T')[0],
      status: analysis.status === 'Fair' ? 'fair' : analysis.status === 'Below Fair Range' ? 'concern' : 'exploitation',
      fairnessStatus: analysis.status
    };
    wageReportsDb.push(newReport);

    res.json({ success: true, data: { report: newReport, analysis } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Wage analysis failed', error: err.message });
  }
});

module.exports = router;
