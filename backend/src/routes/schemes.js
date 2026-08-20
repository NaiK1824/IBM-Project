const express = require('express');
const router = express.Router();
const { schemes } = require('../data/schemes');
const { checkSchemeEligibility } = require('../services/graniteService');

// GET all schemes
router.get('/', (req, res) => {
  const { category } = req.query;
  let results = [...schemes];
  if (category) results = results.filter(s => s.category === category);
  res.json({ success: true, data: results, total: results.length });
});

// GET single scheme
router.get('/:id', (req, res) => {
  const scheme = schemes.find(s => s.id === req.params.id);
  if (!scheme) return res.status(404).json({ success: false, message: 'Scheme not found' });
  res.json({ success: true, data: scheme });
});

// POST check eligibility for a worker profile
router.post('/check-eligibility', async (req, res) => {
  try {
    const workerProfile = req.body;
    if (!workerProfile.sector || !workerProfile.age) {
      return res.status(400).json({ success: false, message: 'Worker profile (age, sector, gender) required' });
    }
    const result = await checkSchemeEligibility(workerProfile, schemes);

    // Enrich with full scheme details
    const enrich = (list) => list.map(item => {
      const scheme = schemes.find(s => s.id === item.schemeId);
      return { ...item, scheme };
    });

    res.json({
      success: true,
      data: {
        eligible: enrich(result.eligible),
        possiblyEligible: enrich(result.possiblyEligible),
        notEligible: enrich(result.notEligible),
        summary: `Found ${result.eligible.length} eligible, ${result.possiblyEligible.length} possibly eligible, and ${result.notEligible.length} not eligible schemes.`,
        disclaimer: 'Eligibility shown is guidance only. Final approval depends on official government verification.'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Eligibility check failed', error: err.message });
  }
});

module.exports = router;
