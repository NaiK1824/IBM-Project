const express = require('express');
const router = express.Router();
const { grievancesDb } = require('../data/grievances');
const { classifyGrievance } = require('../services/graniteService');

// GET all grievances (role-based: officer sees all, public sees anonymized)
router.get('/', (req, res) => {
  const { district, sector, status, urgency, isAnonymous, critical } = req.query;
  let results = [...grievancesDb];
  if (district) results = results.filter(g => g.district === district);
  if (sector) results = results.filter(g => g.sector === sector);
  if (status) results = results.filter(g => g.status === status);
  if (urgency) results = results.filter(g => g.urgency === urgency);
  if (critical === 'true') results = results.filter(g => g.isInCriticalQueue);

  // Hide identity details for anonymous reports
  const safe = results.map(g => ({
    ...g,
    workerName: g.isAnonymous ? 'Anonymous' : g.workerName,
    workerId: g.isAnonymous ? 'ANON-' + g.id : g.workerId,
    employerName: g.isAnonymous ? 'Withheld' : g.employerName
  }));
  res.json({ success: true, data: safe, total: safe.length });
});

// GET grievance stats
router.get('/stats', (req, res) => {
  const byStatus = grievancesDb.reduce((acc, g) => {
    acc[g.status] = (acc[g.status] || 0) + 1;
    return acc;
  }, {});
  const byCategory = grievancesDb.reduce((acc, g) => {
    acc[g.category] = (acc[g.category] || 0) + 1;
    return acc;
  }, {});
  const byDistrict = grievancesDb.reduce((acc, g) => {
    acc[g.district] = (acc[g.district] || 0) + 1;
    return acc;
  }, {});
  const byUrgency = grievancesDb.reduce((acc, g) => {
    acc[g.urgency] = (acc[g.urgency] || 0) + 1;
    return acc;
  }, {});
  // Timeline: group by month
  const byMonth = grievancesDb.reduce((acc, g) => {
    const month = g.reportedAt?.substring(0, 7);
    if (month) acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  res.json({
    success: true,
    data: {
      total: grievancesDb.length,
      open: grievancesDb.filter(g => g.status !== 'Resolved').length,
      resolved: grievancesDb.filter(g => g.status === 'Resolved').length,
      critical: grievancesDb.filter(g => g.isInCriticalQueue).length,
      byStatus, byCategory, byDistrict, byUrgency, byMonth
    }
  });
});

// GET single grievance by ticket ID
router.get('/:ticketId', (req, res) => {
  const g = grievancesDb.find(g => g.ticketId === req.params.ticketId || g.id === req.params.ticketId);
  if (!g) return res.status(404).json({ success: false, message: 'Grievance not found' });
  const safe = {
    ...g,
    workerName: g.isAnonymous ? 'Anonymous' : g.workerName,
    workerId: g.isAnonymous ? 'ANON-' + g.id : g.workerId,
    employerName: g.isAnonymous ? 'Withheld' : g.employerName
  };
  res.json({ success: true, data: safe });
});

// POST submit new grievance
router.post('/', async (req, res) => {
  try {
    const body = req.body;
    const ticketNum = String(grievancesDb.length + 1).padStart(4, '0');
    const ticketId = `GM-2026-${ticketNum}`;

    // AI classification
    const aiResult = await classifyGrievance(body.description || '', body.category || 'Other');

    const grievance = {
      id: ticketId,
      ticketId,
      workerId: body.isAnonymous ? null : (body.workerId || null),
      workerName: body.isAnonymous ? 'Anonymous' : (body.workerName || 'Unknown'),
      isAnonymous: body.isAnonymous === true || body.isAnonymous === 'true',
      category: body.category,
      description: body.description,
      district: body.district,
      sector: body.sector,
      employerName: body.isAnonymous ? 'Withheld' : (body.employerName || 'Not specified'),
      photoAttached: body.photoAttached === true,
      urgency: body.urgency || 'Medium',
      preferredContact: body.preferredContact || 'Phone',
      status: 'Submitted',
      assignedTo: null,
      aiCategory: aiResult.category,
      aiUrgencyScore: aiResult.urgencyScore,
      aiRiskFactors: aiResult.riskFactors,
      aiSuggestedActions: aiResult.suggestedActions,
      aiCaseSummary: aiResult.caseSummary,
      isInCriticalQueue: aiResult.isInCriticalQueue,
      reportedAt: new Date().toISOString().split('T')[0],
      resolvedAt: null,
      statusHistory: [{ status: 'Submitted', timestamp: new Date().toISOString(), note: 'Complaint registered via platform' }]
    };
    grievancesDb.push(grievance);

    res.status(201).json({
      success: true,
      message: 'Grievance submitted successfully',
      data: {
        ticketId,
        aiClassification: aiResult,
        emergencyMessage: 'For immediate danger, contact local emergency services or the official labor helpline: 1800-11-6666'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Grievance submission failed', error: err.message });
  }
});

// PATCH update grievance status
router.patch('/:ticketId/status', (req, res) => {
  const idx = grievancesDb.findIndex(g => g.ticketId === req.params.ticketId);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Grievance not found' });
  const { status, note, assignedTo } = req.body;
  grievancesDb[idx].status = status;
  if (assignedTo) grievancesDb[idx].assignedTo = assignedTo;
  if (status === 'Resolved') grievancesDb[idx].resolvedAt = new Date().toISOString().split('T')[0];
  grievancesDb[idx].statusHistory.push({ status, timestamp: new Date().toISOString(), note: note || '' });
  res.json({ success: true, data: grievancesDb[idx] });
});

module.exports = router;
