import { useEffect, useState } from 'react';
import { fetchMessages, sendMessage } from '../services/api.js';

const ChatDrawer = ({ open, onClose, candidateId, receiverId, socket, currentUser, title }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !candidateId) return;
    const loadMessages = async () => {
      try {
        const response = await fetchMessages(candidateId);
        setMessages(response.messages || []);
      } catch (error) {
        console.error(error);
      }
    };
    loadMessages();
  }, [open, candidateId]);

  useEffect(() => {
    if (!socket) return undefined;
    const handler = (message) => {
      if (message.candidateId === candidateId) {
        setMessages((prev) => [...prev, message]);
      }
    };
    socket.on('message:new', handler);
    return () => socket.off('message:new', handler);
  }, [socket, candidateId]);

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const { message } = await sendMessage(candidateId, { body: input, receiverId });
      setMessages((prev) => [...prev, message]);
      setInput('');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <p className="text-sm uppercase tracking-wide text-slate-500">Live chat</p>
            <p className="text-lg font-semibold text-slate-900">{title}</p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-800">
            ✕
          </button>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto bg-slate-50 px-4 py-4">
          {messages.map((message) => {
            const isMine =
              currentUser?.id &&
              message.senderId &&
              String(message.senderId) === String(currentUser.id);
            return (
              <div key={message.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs rounded-2xl px-4 py-2 text-sm ${
                    isMine ? 'bg-indigo-600 text-white' : 'bg-white text-slate-900 shadow'
                  }`}
                >
                  <p>{message.body}</p>
                  <p className="mt-1 text-xs opacity-70">
                    {new Date(message.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="border-t px-4 py-3">
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="Type a message..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <button
              type="button"
              disabled={loading}
              onClick={handleSend}
              className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatDrawer;

