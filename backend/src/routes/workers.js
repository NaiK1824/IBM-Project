const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { workersDb } = require('../data/workers');
const { extractWorkerSkills } = require('../services/graniteService');

// GET all workers (anonymized for public view)
router.get('/', (req, res) => {
  const { district, sector, state, seekingJob } = req.query;
  let results = [...workersDb];
  if (district) results = results.filter(w => w.currentDistrict === district);
  if (sector) results = results.filter(w => w.sector === sector);
  if (state) results = results.filter(w => w.homeState === state);
  if (seekingJob === 'true') results = results.filter(w => w.seekingJob);

  // Return anonymized data for map/public views
  const anonymized = results.map(w => ({
    id: w.anonymizedId,
    sector: w.sector,
    currentDistrict: w.currentDistrict,
    homeState: w.homeState,
    skills: w.skills,
    ageGroup: w.ageGroup,
    gender: w.gender,
    lat: w.lat,
    lng: w.lng,
    seekingJob: w.seekingJob,
    registeredAt: w.registeredAt
  }));
  res.json({ success: true, data: anonymized, total: anonymized.length });
});

// GET worker stats for dashboard
router.get('/stats', (req, res) => {
  const bySector = workersDb.reduce((acc, w) => {
    acc[w.sector] = (acc[w.sector] || 0) + 1;
    return acc;
  }, {});
  const byDistrict = workersDb.reduce((acc, w) => {
    acc[w.currentDistrict] = (acc[w.currentDistrict] || 0) + 1;
    return acc;
  }, {});
  const byState = workersDb.reduce((acc, w) => {
    acc[w.homeState] = (acc[w.homeState] || 0) + 1;
    return acc;
  }, {});
  const byGender = workersDb.reduce((acc, w) => {
    acc[w.gender] = (acc[w.gender] || 0) + 1;
    return acc;
  }, {});
  res.json({
    success: true,
    data: {
      total: workersDb.length,
      bySector, byDistrict, byState, byGender,
      seekingJob: workersDb.filter(w => w.seekingJob).length,
      withDocuments: workersDb.filter(w => w.hasDocuments).length
    }
  });
});

// GET single worker (full data - officer only view)
router.get('/:id', (req, res) => {
  const worker = workersDb.find(w => w.id === req.params.id || w.anonymizedId === req.params.id);
  if (!worker) return res.status(404).json({ success: false, message: 'Worker not found' });
  // In production, check auth role before returning full data
  res.json({ success: true, data: worker });
});

// POST register new worker
router.post('/', async (req, res) => {
  try {
    const body = req.body;
    const newId = `WRK-${String(workersDb.length + 1).padStart(3, '0')}`;
    const anonId = `WRK-A${String(workersDb.length + 1).padStart(3, '0')}`;

    // AI skill extraction
    let aiSkills = { skills: [], suggestedRoles: [], summary: '' };
    if (body.skillsRaw) {
      aiSkills = await extractWorkerSkills(body.skillsRaw, body.sector);
    }

    const worker = {
      id: newId,
      anonymizedId: anonId,
      name: body.name,
      mobile: body.mobile ? body.mobile.replace(/\d(?=\d{4})/g, 'X') : 'XXXXXXXXXX',
      age: parseInt(body.age) || 25,
      ageGroup: body.ageGroup || '25-35',
      gender: body.gender || 'Male',
      homeState: body.homeState,
      language: body.language || 'Hindi',
      currentDistrict: body.currentDistrict,
      currentCity: body.currentCity || body.currentDistrict,
      sector: body.sector,
      skills: aiSkills.skills.length > 0 ? aiSkills.skills : (body.skills || []),
      skillsRaw: body.skillsRaw || '',
      aiSkillSummary: aiSkills.summary,
      aiSuggestedRoles: aiSkills.suggestedRoles,
      experience: body.experience || '1 year',
      dailyWage: parseInt(body.dailyWage) || 400,
      monthlyWage: parseInt(body.monthlyWage) || 10000,
      employerName: body.employerName || 'Not specified',
      hasDocuments: body.hasDocuments === true || body.hasDocuments === 'true',
      seekingJob: body.seekingJob === true || body.seekingJob === 'true',
      lat: parseFloat(body.lat) || 22.3,
      lng: parseFloat(body.lng) || 72.6,
      registeredAt: new Date().toISOString().split('T')[0],
      status: 'active',
      consentGiven: body.consentGiven || false
    };
    workersDb.push(worker);
    res.status(201).json({
      success: true,
      message: 'Worker registered successfully',
      data: { id: newId, anonymizedId: anonId, aiSkills }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Registration failed', error: err.message });
  }
});

module.exports = router;
