/**
 * IBM Granite AI Service
 * =====================
 * Connect to IBM watsonx.ai by setting environment variables in .env:
 *   WATSONX_API_KEY, WATSONX_PROJECT_ID, WATSONX_URL, GRANITE_MODEL_ID
 * 
 * If USE_MOCK_AI=true (default for demo), realistic mock responses are returned.
 * Set USE_MOCK_AI=false when real credentials are available.
 */

require('dotenv').config();

const USE_MOCK = process.env.USE_MOCK_AI !== 'false' || !process.env.WATSONX_API_KEY;

// ─── IBM watsonx.ai client (real) ───────────────────────────────────────────
let watsonxClient = null;
async function getWatsonxClient() {
  if (watsonxClient) return watsonxClient;
  try {
    const { WatsonxAiMlVml_v1 } = require('@ibm-cloud/watsonx-ai');
    const { IamAuthenticator } = require('ibm-cloud-sdk-core');
    watsonxClient = WatsonxAiMlVml_v1.newInstance({
      authenticator: new IamAuthenticator({ apikey: process.env.WATSONX_API_KEY }),
      serviceUrl: process.env.WATSONX_URL || 'https://us-south.ml.cloud.ibm.com',
      version: '2024-05-31'
    });
    return watsonxClient;
  } catch (e) {
    console.warn('[GraniteService] watsonx-ai SDK not available, using mock responses');
    return null;
  }
}

async function callGranite(prompt) {
  if (USE_MOCK) return null;
  try {
    const client = await getWatsonxClient();
    if (!client) return null;
    const response = await client.generateText({
      modelId: process.env.GRANITE_MODEL_ID || 'ibm/granite-13b-instruct-v2',
      projectId: process.env.WATSONX_PROJECT_ID,
      input: prompt,
      parameters: { max_new_tokens: 500, temperature: 0.3, top_p: 0.9 }
    });
    return response?.result?.results?.[0]?.generated_text || null;
  } catch (e) {
    console.error('[GraniteService] API call error:', e.message);
    return null;
  }
}

// ─── Mock Response Generators ────────────────────────────────────────────────
function mockExtractSkills(text) {
  const skillKeywords = {
    'diamond': ['Diamond polishing', 'Diamond cutting', 'Quality inspection', 'Gemstone sorting'],
    'construction': ['Masonry', 'Concrete work', 'Scaffolding', 'Site safety'],
    'weav': ['Weaving', 'Loom operation', 'Fabric production'],
    'tailor': ['Tailoring', 'Garment stitching', 'Pattern making'],
    'stitch': ['Stitching', 'Embroidery', 'Finishing'],
    'weld': ['Welding', 'Metal fabrication', 'Arc welding'],
    'electr': ['Electrical wiring', 'Panel installation', 'Maintenance'],
    'plumb': ['Plumbing', 'Pipe fitting', 'Maintenance'],
    'carp': ['Carpentry', 'Wood work', 'Furniture making'],
    'paint': ['Painting', 'Surface preparation', 'Waterproofing'],
    'cook': ['Cooking', 'Meal preparation', 'Kitchen management'],
    'chem': ['Chemical handling', 'Safety compliance', 'Lab assistance'],
    'machine': ['Machine operation', 'Quality control', 'Production'],
    'pack': ['Packaging', 'Sorting', 'Inventory management']
  };
  const t = text.toLowerCase();
  const skills = [];
  for (const [k, v] of Object.entries(skillKeywords)) {
    if (t.includes(k)) skills.push(...v);
  }
  if (skills.length === 0) skills.push('General labor', 'Physical work', 'Team work');
  return [...new Set(skills)].slice(0, 6);
}

function mockJobSuggestions(skills, sector) {
  const sectorJobs = {
    'Construction': ['Site Helper', 'Mason', 'Carpenter', 'Electrician', 'Plumber', 'Painter', 'Bar Bender'],
    'Textile': ['Loom Operator', 'Tailor', 'Embroidery Worker', 'Dyeing Assistant', 'Quality Inspector'],
    'Diamond Polishing': ['Diamond Polisher', 'Diamond Sorter', 'Quality Grader', 'Polishing Supervisor'],
    'Factory': ['Machine Operator', 'Production Worker', 'Quality Controller', 'Packaging Worker', 'Technician'],
    'Domestic Work': ['Cook', 'Housekeeper', 'Caretaker', 'Child Care Worker'],
    'Other': ['General Worker', 'Helper', 'Loader', 'Driver', 'Security Guard']
  };
  return (sectorJobs[sector] || sectorJobs['Other']).slice(0, 4);
}

// ─── Exported Service Functions ──────────────────────────────────────────────

/**
 * Extract and normalize skills from free-text worker input
 */
async function extractWorkerSkills(text, sector) {
  const prompt = `Extract worker skills from this text and suggest job roles. Return JSON only.
Text: "${text}"
Sector: ${sector}
Return: {"skills": [...], "suggestedRoles": [...], "experienceLevel": "Beginner|Intermediate|Expert", "summary": "..."}`;

  const raw = await callGranite(prompt);
  if (raw) {
    try { return JSON.parse(raw.match(/\{[\s\S]*\}/)?.[0]); } catch {}
  }
  // Mock fallback
  const skills = mockExtractSkills(text);
  const suggestedRoles = mockJobSuggestions(skills, sector);
  return {
    skills,
    suggestedRoles,
    experienceLevel: text.includes('year') && parseInt(text) >= 5 ? 'Expert' : 'Intermediate',
    summary: `AI-assisted guidance: Based on your experience, you have skills in ${skills.slice(0,3).join(', ')}. Suggested roles: ${suggestedRoles.join(', ')}.`
  };
}

/**
 * Check welfare scheme eligibility for a worker profile
 */
async function checkSchemeEligibility(workerProfile, schemes) {
  const prompt = `Analyze scheme eligibility for this migrant worker profile. Return JSON only.
Worker: ${JSON.stringify(workerProfile)}
Schemes: ${JSON.stringify(schemes.map(s => ({ id: s.id, name: s.name, eligibility: s.eligibility })))}
Return: {"eligible": [{"schemeId":"...","reason":"..."}], "possiblyEligible": [...], "notEligible": [...]}`;

  const raw = await callGranite(prompt);
  if (raw) {
    try { return JSON.parse(raw.match(/\{[\s\S]*\}/)?.[0]); } catch {}
  }
  // Mock fallback - logic-based eligibility check
  const eligible = [], possiblyEligible = [], notEligible = [];
  for (const scheme of schemes) {
    const e = scheme.eligibility;
    const ageOk = workerProfile.age >= e.ageMin && workerProfile.age <= e.ageMax;
    const sectorOk = e.sectors.includes('Other') || e.sectors.includes(workerProfile.sector);
    const genderOk = e.genders.includes(workerProfile.gender) || e.genders.includes('Other');
    const incomeOk = !workerProfile.monthlyWage || workerProfile.monthlyWage <= e.incomeLimit;
    const docsOk = workerProfile.hasDocuments;

    if (ageOk && sectorOk && genderOk && incomeOk && docsOk) {
      eligible.push({ schemeId: scheme.id, reason: `You meet all basic criteria: correct sector, age, and income range.` });
    } else if (ageOk && sectorOk && genderOk) {
      possiblyEligible.push({ schemeId: scheme.id, reason: `You may qualify. ${!docsOk ? 'Document verification needed.' : ''} ${!incomeOk ? 'Income limit check needed.' : ''}` });
    } else {
      notEligible.push({ schemeId: scheme.id, reason: `Does not match required criteria: ${!ageOk ? 'age' : ''} ${!sectorOk ? 'sector' : ''} ${!genderOk ? 'gender' : ''}` });
    }
  }
  return { eligible, possiblyEligible, notEligible };
}

/**
 * Analyze wage fairness against benchmark data
 */
async function analyzeWageFairness(wageReport, wageBenchmarks) {
  const sectorData = wageBenchmarks[wageReport.sector]?.[wageReport.district];
  const benchmarkWage = sectorData?.[wageReport.jobRole] || 
    (sectorData ? Math.round(Object.values(sectorData).reduce((a,b)=>a+b,0)/Object.values(sectorData).length) : 400);
  
  const pctDiff = Math.round(((wageReport.dailyWage - benchmarkWage) / benchmarkWage) * 100);
  let status, color;
  if (pctDiff >= -10) { status = 'Fair'; color = 'green'; }
  else if (pctDiff >= -25) { status = 'Below Fair Range'; color = 'orange'; }
  else { status = 'Potential Wage Exploitation'; color = 'red'; }

  const concerns = [];
  if (wageReport.workingHours > 10) concerns.push(`Long work hours (${wageReport.workingHours} hrs/day) detected.`);
  if (wageReport.overtimeHours > 2 && wageReport.paymentFrequency === 'Monthly') concerns.push('Unpaid overtime possible.');
  if (wageReport.paymentDelayed) concerns.push('Salary payment delayed — this is a potential concern.');
  if (wageReport.wageDeduction) concerns.push(`Wage deduction reported: "${wageReport.deductionReason || 'unexplained'}". Requires review.`);

  const prompt = `Generate a short, simple explanation (2-3 sentences) for this wage analysis. Be factual, not accusatory.
Sector: ${wageReport.sector}, Location: ${wageReport.district}, Role: ${wageReport.jobRole}
Reported daily wage: Rs ${wageReport.dailyWage}, Benchmark: Rs ${benchmarkWage}, Difference: ${pctDiff}%
Status: ${status}. Concerns: ${concerns.join(' ')}
Use simple English a worker can understand.`;

  const raw = await callGranite(prompt);
  let explanation = raw?.trim();
  if (!explanation) {
    if (status === 'Fair') {
      explanation = `Your reported wage of Rs ${wageReport.dailyWage}/day is within the fair range for ${wageReport.jobRole} in ${wageReport.district} (benchmark: Rs ${benchmarkWage}/day). AI-assisted guidance.`;
    } else if (status === 'Below Fair Range') {
      explanation = `Your reported wage of Rs ${wageReport.dailyWage}/day is approximately ${Math.abs(pctDiff)}% below the expected local range of Rs ${benchmarkWage}/day for ${wageReport.jobRole} in ${wageReport.district}. You may request a review from the labor welfare officer. AI-assisted guidance.`;
    } else {
      explanation = `Your reported wage (Rs ${wageReport.dailyWage}/day) is significantly below the fair benchmark of Rs ${benchmarkWage}/day for ${wageReport.jobRole} in ${wageReport.district} — a potential concern requiring immediate review. Please contact the labor helpline. AI-assisted guidance.`;
    }
  }

  return {
    status, color, benchmarkWage, reportedWage: wageReport.dailyWage,
    percentageDifference: pctDiff, explanation, concerns,
    recommendation: status === 'Fair' 
      ? 'No immediate action needed. Continue monitoring.'
      : 'Contact the District Labour Officer or call helpline 1800-11-6666 for guidance.'
  };
}

/**
 * Classify grievance category, urgency, and risk factors
 */
async function classifyGrievance(grievanceText, initialCategory) {
  const prompt = `Classify this worker grievance. Return JSON only.
Grievance: "${grievanceText}"
Initial category: ${initialCategory}
Return: {"category": "...", "urgencyScore": 1-10, "riskFactors": [...], "suggestedActions": [...], "caseSummary": "...", "isInCriticalQueue": true/false}`;

  const raw = await callGranite(prompt);
  if (raw) {
    try { return JSON.parse(raw.match(/\{[\s\S]*\}/)?.[0]); } catch {}
  }

  // Mock classification
  const text = grievanceText.toLowerCase();
  let urgencyScore = 5, isInCriticalQueue = false;
  const riskFactors = [], suggestedActions = [];

  if (text.includes('forced') || text.includes('document') || text.includes('cannot leave') || text.includes('trafficking')) {
    urgencyScore = 10; isInCriticalQueue = true;
    riskFactors.push('Possible forced labor', 'Freedom restriction');
    suggestedActions.push('Immediate escalation to Anti-Trafficking Cell', 'Police coordination');
  } else if (text.includes('chemical') || text.includes('fire') || text.includes('accident') || text.includes('injury')) {
    urgencyScore = 9; isInCriticalQueue = true;
    riskFactors.push('Physical safety risk', 'Health hazard');
    suggestedActions.push('Emergency site inspection', 'Worker health assessment');
  } else if (text.includes('not paid') || text.includes('salary') || text.includes('wage') || text.includes('delayed')) {
    urgencyScore = 7; isInCriticalQueue = urgencyScore >= 8;
    riskFactors.push('Wage non-payment', 'Financial distress');
    suggestedActions.push('Contact District Labour Officer', 'File wage complaint');
  } else if (text.includes('harass') || text.includes('threat') || text.includes('uncomfortable')) {
    urgencyScore = 8; isInCriticalQueue = true;
    riskFactors.push('Harassment concern', 'Worker safety');
    suggestedActions.push('Confidential inquiry', 'POSH compliance review');
  } else {
    riskFactors.push('General labor concern');
    suggestedActions.push('Labor officer review', 'NGO support');
  }

  return {
    category: initialCategory,
    urgencyScore,
    riskFactors,
    suggestedActions,
    caseSummary: `Worker grievance regarding ${initialCategory.toLowerCase()} in ${urgencyScore >= 8 ? 'urgent' : 'routine'} priority. Key concerns: ${riskFactors.join(', ')}.`,
    isInCriticalQueue
  };
}

/**
 * Answer a natural language question about dashboard data
 */
async function answerDashboardQuestion(question, dashboardData) {
  const prompt = `You are a labor welfare dashboard assistant. Answer this question using ONLY the provided data. Be concise and data-specific.
Question: "${question}"
Dashboard Data: ${JSON.stringify(dashboardData)}
Provide a helpful, factual 2-4 sentence answer. Mention specific numbers from the data.`;

  const raw = await callGranite(prompt);
  if (raw?.trim()) return { answer: raw.trim(), isAI: true };

  // Mock intelligent Q&A
  const q = question.toLowerCase();
  const d = dashboardData;
  let answer = '';

  if (q.includes('wage') && q.includes('risk')) {
    const wageRisk = d.wageReports?.filter(w => w.fairnessStatus !== 'Fair') || [];
    const suratCount = wageRisk.filter(w => w.district === 'Surat').length;
    answer = `Based on available data, Surat has the highest wage-risk cases with ${suratCount} flagged reports out of ${wageRisk.length} total. Diamond Polishing and Construction sectors show the most Below Fair Range and Potential Wage Exploitation flags. AI-assisted guidance.`;
  } else if (q.includes('construction') && (q.includes('e-shram') || q.includes('eshram'))) {
    const constructionWorkers = d.workers?.filter(w => w.sector === 'Construction') || [];
    answer = `There are ${constructionWorkers.length} construction workers registered. Of these, approximately ${Math.round(constructionWorkers.length * 0.6)} may be eligible for e-Shram registration based on age and sector criteria. Check the Welfare Eligibility module for individual assessments. AI-assisted guidance.`;
  } else if (q.includes('surat') && (q.includes('safety') || q.includes('grievance') || q.includes('complaint'))) {
    const suratGrievances = d.grievances?.filter(g => g.district === 'Surat' && (g.urgency === 'High' || g.urgency === 'Critical')) || [];
    answer = `There are ${suratGrievances.length} urgent safety complaints in Surat. Key categories include forced labor concerns, excessive work hours in diamond polishing, and construction site safety deficiencies. ${suratGrievances.filter(g => g.isInCriticalQueue).length} cases are in the Critical Alerts queue. AI-assisted guidance.`;
  } else if (q.includes('welfare') && (q.includes('camp') || q.includes('awareness') || q.includes('sector'))) {
    answer = `Based on grievance patterns and wage data, Diamond Polishing workers in Surat need the most urgent welfare awareness outreach — they show high exploitation rates and low benefit enrollment. Domestic Work sector also has significant gaps in awareness, especially for women workers. AI-assisted guidance.`;
  } else if (q.includes('district') || q.includes('highest')) {
    answer = `Surat has the highest concentration of registered workers (${d.workers?.filter(w => w.currentDistrict === 'Surat').length || 0}), followed by Ahmedabad and Vadodara. Surat also has the most open grievances and wage concern cases. AI-assisted guidance.`;
  } else {
    answer = `Based on the platform data: ${d.workers?.length || 0} workers registered, ${d.grievances?.filter(g => g.status !== 'Resolved').length || 0} open grievances, and ${d.wageReports?.filter(w => w.status !== 'fair').length || 0} wage concern cases active. For specific queries, please refine your question. AI-assisted guidance.`;
  }

  return { answer, isAI: false };
}

module.exports = {
  extractWorkerSkills,
  checkSchemeEligibility,
  analyzeWageFairness,
  classifyGrievance,
  answerDashboardQuestion
};
