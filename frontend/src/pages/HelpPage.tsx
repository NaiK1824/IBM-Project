import React, { useState } from 'react';
import { Phone, ExternalLink, HelpCircle, Book, Globe, MessageSquare } from 'lucide-react';

const HELPLINES = [
  { name: 'National Labour Helpline', number: '1800-11-6666', note: 'Toll-free, 24/7', urgent: true },
  { name: 'e-Shram Registration', number: '14434', note: 'For e-Shram help', urgent: false },
  { name: 'Ayushman Bharat / PMJAY', number: '14555', note: 'Health insurance support', urgent: false },
  { name: 'Women Helpline', number: '181', note: 'Women in distress', urgent: true },
  { name: 'Police / Emergency', number: '112', note: 'All emergencies', urgent: true },
  { name: 'Child Helpline', number: '1098', note: 'For children in need', urgent: true },
  { name: 'Shram Suvidha', number: '14747', note: 'Labour compliance', urgent: false },
  { name: 'PMSBY / Insurance', number: '1800-11-1109', note: 'Accident insurance', urgent: false },
];

const FAQS: { q: string; a: string; lang: string }[] = [
  { lang: 'en', q: 'How do I register as a migrant worker?', a: 'Go to "My Profile" from the menu. Fill in your name, skills, sector, and district. The AI will analyze your skills and suggest job roles. No fee required.' },
  { lang: 'en', q: 'What is e-Shram and why should I register?', a: 'e-Shram is a national database for unorganized workers. After registration you get a UAN card, Rs 2 lakh accident insurance, and access to welfare schemes. Register free at eshram.gov.in or by calling 14434.' },
  { lang: 'en', q: 'My salary has not been paid. What should I do?', a: 'Use the "Report Issue" page to file a complaint. Select "Non-payment or delayed wage" category. You can report anonymously. The AI will classify urgency and route to the nearest Labour Officer. Call 1800-11-6666 for urgent help.' },
  { lang: 'en', q: 'How do I know if my wages are fair?', a: 'Use the Wage Fairness Checker. Enter your sector, district, job role and daily wage. The AI compares your wage with local benchmarks and tells you if it is Fair, Below Fair Range, or a Potential Concern.' },
  { lang: 'en', q: 'Can I report anonymously?', a: 'Yes. On the Grievance page, turn ON the Anonymous toggle. Your name and contact will be hidden from officers. Only the complaint content will be seen.' },
  { lang: 'hi', q: 'मैं मजदूरी की शिकायत कैसे करूं?', a: '"समस्या रिपोर्ट करें" पेज पर जाएं। अपनी समस्या लिखें। आप अपना नाम छुपा सकते हैं (गुमनाम रिपोर्ट)। AI आपकी समस्या को वर्गीकृत करेगा और श्रम अधिकारी को भेजेगा। तुरंत सहायता के लिए: 1800-11-6666' },
  { lang: 'hi', q: 'कल्याण योजनाएं कैसे देखें?', a: '"कल्याण योजना" पेज पर जाएं। अपनी उम्र, क्षेत्र और जिला भरें। AI बताएगा कि आप किन योजनाओं के लिए पात्र हैं। e-श्रम, आयुष्मान भारत, BOCW जैसी योजनाएं मिल सकती हैं।' },
  { lang: 'gu', q: 'e-Shram નોંધણી ક્યાં કરવી?', a: 'eshram.gov.in પર અથવા 14434 પર ફોન કરો. નોંધણી મફત છે. Aadhaar Card અને Bank Account જરૂરી. UAN card મળશે.' },
];

const GUIDES = [
  { icon: '📱', title: 'How to Register', steps: ['Go to "My Profile"', 'Fill your details in simple forms', 'Describe your skills in your own words', 'Submit — AI extracts and stores your profile', 'You get a Worker ID'] },
  { icon: '💰', title: 'Wage Check Guide', steps: ['Go to "Wage Check"', 'Select your sector and district', 'Enter your daily wage and hours', 'AI compares with fair benchmark', 'See if your wage is Fair, Low, or Concern'] },
  { icon: '📋', title: 'Scheme Eligibility', steps: ['Go to "Welfare Schemes"', 'Select your age, sector, and district', 'Check if you have documents', 'AI shows eligible schemes', 'Follow next steps for enrollment'] },
  { icon: '🛡️', title: 'File a Complaint', steps: ['Go to "Report Issue"', 'Select issue category', 'Describe what happened', 'Choose anonymous if needed', 'Submit — you get a Ticket ID', 'Track status with Ticket ID'] },
];

export default function HelpPage() {
  const [language, setLanguage] = useState('en');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter(f => language === 'en' ? f.lang === 'en' : f.lang === language || f.lang === 'en');

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--navy)' }}>❓ Help & Support</h1>
          <p style={{ color: 'var(--gray-600)' }}>Guides, helplines, FAQs and multilingual support for migrant workers.</p>
        </div>
        <select value={language} onChange={e => setLanguage(e.target.value)} className="form-control" style={{ width: 150 }}>
          <option value="en">🌐 English</option>
          <option value="hi">हिंदी Hindi</option>
          <option value="gu">ગુજ Gujarati</option>
        </select>
      </div>

      {/* Emergency banner */}
      <div className="alert alert-error" style={{ marginBottom: 24, fontSize: '1rem' }}>
        🚨 <strong>Emergency?</strong> Call <a href="tel:1800111666" style={{ color: 'inherit', textDecoration: 'underline' }}>1800-11-6666</a> (Labour Helpline, Free) or <a href="tel:112" style={{ color: 'inherit', textDecoration: 'underline' }}>112</a> (Emergency Services)
      </div>

      {/* Helplines */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title" style={{ marginBottom: 14 }}>
          <Phone size={18} /> Important Helplines
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
          {HELPLINES.map(h => (
            <div key={h.number} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
              background: h.urgent ? '#fef2f2' : 'var(--gray-50)',
              borderRadius: 8, border: `1px solid ${h.urgent ? '#fca5a5' : 'var(--border)'}`
            }}>
              <div style={{ fontSize: '1.3rem' }}>{h.urgent ? '🚨' : '📞'}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--navy)' }}>{h.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{h.note}</div>
              </div>
              <a href={`tel:${h.number}`} style={{ fontWeight: 800, fontSize: '1rem', color: h.urgent ? 'var(--red)' : 'var(--teal)', textDecoration: 'none' }}>
                {h.number}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Guides */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title" style={{ marginBottom: 16 }}>📖 How To Use This Platform</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {GUIDES.map(g => (
            <div key={g.title} style={{ background: 'var(--gray-50)', borderRadius: 8, padding: 16, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>{g.icon}</div>
              <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>{g.title}</div>
              <ol style={{ paddingLeft: 16, margin: 0 }}>
                {g.steps.map((s, i) => <li key={i} style={{ fontSize: '0.82rem', color: 'var(--gray-700)', marginBottom: 4 }}>{s}</li>)}
              </ol>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title" style={{ marginBottom: 14 }}>
          <HelpCircle size={18} /> Frequently Asked Questions
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filteredFaqs.map((faq, i) => (
            <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                style={{
                  width: '100%', textAlign: 'left', padding: '12px 16px', background: expandedFaq === i ? 'var(--teal-bg)' : 'white',
                  border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', gap: 12, fontWeight: 600,
                  fontSize: '0.9rem', color: 'var(--navy)', transition: 'background 0.15s'
                }}
              >
                <span>{faq.q}</span>
                <span style={{ flexShrink: 0, color: 'var(--teal)' }}>{expandedFaq === i ? '▲' : '▼'}</span>
              </button>
              {expandedFaq === i && (
                <div style={{ padding: '12px 16px', background: 'var(--gray-50)', fontSize: '0.88rem', color: 'var(--gray-700)', lineHeight: 1.7, borderTop: '1px solid var(--border)' }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Useful links */}
      <div className="card">
        <div className="card-title" style={{ marginBottom: 14 }}>🔗 Useful Government Links</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
          {[
            { name: 'e-Shram Portal', url: 'https://eshram.gov.in', desc: 'Register as unorganized worker' },
            { name: 'PM-JAY / Ayushman Bharat', url: 'https://pmjay.gov.in', desc: 'Health insurance portal' },
            { name: 'Shram Suvidha Portal', url: 'https://shramsuvidha.gov.in', desc: 'Labour compliance and helpline' },
            { name: 'Jan Suraksha', url: 'https://jansuraksha.gov.in', desc: 'Accident and life insurance' },
            { name: 'Skill India / PMKVY', url: 'https://pmkvyofficial.org', desc: 'Free skill training' },
            { name: 'National Food Portal', url: 'https://nfsa.gov.in', desc: 'Ration / PDS support' },
          ].map(l => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <div style={{
                padding: '12px 14px', background: 'var(--gray-50)', border: '1px solid var(--border)',
                borderRadius: 8, transition: 'all 0.15s', cursor: 'pointer'
              }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {l.name} <ExternalLink size={12} color="var(--gray-400)" />
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginTop: 3 }}>{l.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <p className="disclaimer" style={{ marginTop: 24 }}>
        This platform provides AI-assisted guidance. For legal matters, contact a qualified advocate or the official Labour Court. IBM Granite AI recommendations are guidance only.
      </p>
    </div>
  );
}
