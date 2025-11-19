import { useState } from 'react';
import { sendAssistantPrompt } from '../services/api.js';

const AssistantDrawer = ({ open, onClose, persona }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I can help with quick hiring tips, availability questions, or offer advice.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { role: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    try {
      const response = await sendAssistantPrompt(persona, userMessage.text);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: response.message || "I'm still thinking — please try again in a moment.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: error.message || 'Something went wrong. Try again later.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/40">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">InstHire Copilot</p>
            <p className="text-lg font-semibold text-slate-900">
              {persona === 'worker' ? 'Seeker assistant' : 'Provider assistant'}
            </p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-800">
            ✕
          </button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4">
          {messages.map((message, index) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs rounded-2xl px-4 py-2 text-sm ${
                  message.role === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-900 shadow'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t px-4 py-3">
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="Ask anything..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <button
              type="button"
              disabled={loading}
              onClick={handleSend}
              className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              {loading ? '…' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssistantDrawer;

