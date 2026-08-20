import React, { useState } from 'react';
import { MessageSquare, X, Send, Mic } from 'lucide-react';
import { dashboardAPI } from '../services/api';

interface Message { role: 'bot' | 'user'; text: string; }

const QUICK_QUESTIONS = [
  'Which district has most wage issues?',
  'Show urgent grievances in Surat',
  'Which sector needs welfare camps?',
  'How many workers in Ahmedabad?'
];

const WELCOME_MSG: Message = {
  role: 'bot',
  text: 'Namaste! 🙏 I am Mitra Sahayak AI. I can help you find welfare schemes, check wages, or answer questions about worker welfare. How can I help you today?'
};

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async (text?: string) => {
    const q = (text || input).trim();
    if (!q) return;
    setInput('');
    setMessages(m => [...m, { role: 'user', text: q }]);
    setLoading(true);
    try {
      const res = await dashboardAPI.askQuestion(q) as any;
      const answer = res?.data?.answer || 'I could not find specific information. Please check the relevant module or contact the helpdesk.';
      setMessages(m => [...m, { role: 'bot', text: answer }]);
    } catch {
      setMessages(m => [...m, { role: 'bot', text: 'Sorry, I could not process that. Please try again or contact the helpdesk at 1800-11-6666.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-widget">
      {open && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <div className="bot-avatar">🤖</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Mitra Sahayak AI</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.75 }}>AI-assisted guidance • Online</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
              <X size={16} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-msg ${m.role}`}>
                {m.role === 'bot' && <span style={{ fontSize: '1rem' }}>🤖</span>}
                <div className="chatbot-bubble">{m.text}</div>
              </div>
            ))}
            {loading && (
              <div className="chatbot-msg bot">
                <span>🤖</span>
                <div className="chatbot-bubble" style={{ display: 'flex', gap: 4 }}>
                  <span className="spinner spinner-dark" style={{ width: 14, height: 14 }} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Thinking…</span>
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div style={{ marginTop: 4 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: 6 }}>Quick questions:</div>
                {QUICK_QUESTIONS.map(q => (
                  <button key={q} onClick={() => send(q)} style={{
                    display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', margin: '4px 0',
                    background: 'var(--gray-50)', border: '1px solid var(--border)', borderRadius: 8,
                    cursor: 'pointer', fontSize: '0.78rem', color: 'var(--navy)', transition: 'background 0.1s'
                  }}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="chatbot-input-row">
            <button title="Voice input (placeholder)" style={{ background: 'none', border: 'none', color: 'var(--teal)', cursor: 'pointer', padding: 4 }}>
              <Mic size={16} />
            </button>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask about welfare, wages, schemes…"
            />
            <button onClick={() => send()} disabled={loading || !input.trim()}>
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      <button className="chatbot-trigger" onClick={() => setOpen(!open)} title="Open Mitra Sahayak AI">
        {open ? <X size={22} /> : <MessageSquare size={22} />}
        {!open && <span className="notif-dot" />}
      </button>
    </div>
  );
}
