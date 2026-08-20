const express = require('express');
const router = express.Router();
const { workersDb } = require('../data/workers');
const { wageReportsDb } = require('../data/wageData');
const { grievancesDb } = require('../data/grievances');
const { schemes } = require('../data/schemes');
const { answerDashboardQuestion } = require('../services/graniteService');

// GET full dashboard summary
router.get('/summary', (req, res) => {
  const totalWorkers = workersDb.length;
  const bySector = workersDb.reduce((acc, w) => { acc[w.sector] = (acc[w.sector]||0)+1; return acc; }, {});
  const byState = workersDb.reduce((acc, w) => { acc[w.homeState] = (acc[w.homeState]||0)+1; return acc; }, {});
  const byDistrict = workersDb.reduce((acc, w) => { acc[w.currentDistrict] = (acc[w.currentDistrict]||0)+1; return acc; }, {});

  const openGrievances = grievancesDb.filter(g => g.status !== 'Resolved').length;
  const criticalAlerts = grievancesDb.filter(g => g.isInCriticalQueue && g.status !== 'Resolved').length;
  const resolvedCases = grievancesDb.filter(g => g.status === 'Resolved').length;

  const wageConcerns = wageReportsDb.filter(w => w.fairnessStatus !== 'Fair').length;
  const exploitationCases = wageReportsDb.filter(w => w.fairnessStatus === 'Potential Wage Exploitation').length;

  // Scheme enrollment progress mock
  const schemeEnrollment = {
    'e-Shram': Math.round(totalWorkers * 0.45),
    'BOCW': Math.round(totalWorkers * 0.18),
    'Ayushman Bharat': Math.round(totalWorkers * 0.32),
    'PMSBY': Math.round(totalWorkers * 0.28),
    'PDS': Math.round(totalWorkers * 0.55)
  };

  // Grievance timeline
  const grievanceTimeline = grievancesDb.reduce((acc, g) => {
    const month = g.reportedAt?.substring(0, 7);
    if (month) acc[month] = (acc[month]||0)+1;
    return acc;
  }, {});

  // Recent grievances
  const recentGrievances = [...grievancesDb]
    .sort((a,b) => new Date(b.reportedAt) - new Date(a.reportedAt))
    .slice(0, 10)
    .map(g => ({
      ticketId: g.ticketId,
      category: g.category,
      district: g.district,
      sector: g.sector,
      urgency: g.urgency,
      status: g.status,
      isInCriticalQueue: g.isInCriticalQueue,
      reportedAt: g.reportedAt,
      aiUrgencyScore: g.aiUrgencyScore,
      workerName: g.isAnonymous ? 'Anonymous' : g.workerName
    }));

  // Workers needing assistance (no docs or seeking job)
  const needingAssistance = workersDb
    .filter(w => !w.hasDocuments || w.seekingJob)
    .map(w => ({
      anonymizedId: w.anonymizedId,
      sector: w.sector,
      district: w.currentDistrict,
      homeState: w.homeState,
      hasDocuments: w.hasDocuments,
      seekingJob: w.seekingJob,
      ageGroup: w.ageGroup
    }));

  res.json({
    success: true,
    data: {
      totalWorkers, bySector, byState, byDistrict,
      openGrievances, criticalAlerts, resolvedCases,
      wageConcerns, exploitationCases,
      schemeEnrollment, grievanceTimeline,
      recentGrievances, needingAssistance,
      totalSchemes: schemes.length,
      seekingJob: workersDb.filter(w => w.seekingJob).length
    }
  });
});

// POST AI dashboard question answering
router.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ success: false, message: 'Question is required' });

    const dashboardData = {
      workers: workersDb.map(w => ({ id: w.anonymizedId, sector: w.sector, currentDistrict: w.currentDistrict, homeState: w.homeState })),
      wageReports: wageReportsDb.map(r => ({ id: r.id, sector: r.sector, district: r.district, fairnessStatus: r.fairnessStatus, status: r.status })),
      grievances: grievancesDb.map(g => ({ id: g.id, district: g.district, sector: g.sector, urgency: g.urgency, status: g.status, isInCriticalQueue: g.isInCriticalQueue }))
    };
    const result = await answerDashboardQuestion(question, dashboardData);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: 'AI query failed', error: err.message });
  }
});

module.exports = router;
