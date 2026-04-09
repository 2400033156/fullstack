import React, { useState } from 'react';

interface Conversation {
  id: string;
  name: string;
  lastMessage: string;
  updatedAt: string; // ISO
}

interface MessageItem {
  id: string;
  from: 'me' | 'them';
  text: string;
  sentAt: string;
}

const MessagesPage: React.FC = () => {
  const [conversations] = useState<Conversation[]>([
    { id: 'c1', name: 'Sarah (Mentor)', lastMessage: 'See you at 10 AM tomorrow.', updatedAt: '2025-01-20T09:30:00Z' },
    { id: 'c2', name: 'Hiring Team', lastMessage: 'Please share your portfolio links.', updatedAt: '2025-01-19T16:15:00Z' },
  ]);
  const [activeId, setActiveId] = useState<string>('c1');
  const [messages, setMessages] = useState<Record<string, MessageItem[]>>({
    c1: [
      { id: 'm1', from: 'them', text: 'Hi! Ready for our sync?', sentAt: '2025-01-20T09:00:00Z' },
      { id: 'm2', from: 'me', text: 'Yes, absolutely!', sentAt: '2025-01-20T09:05:00Z' },
      { id: 'm3', from: 'them', text: 'Great. See you at 10 AM tomorrow.', sentAt: '2025-01-20T09:10:00Z' },
    ],
    c2: [
      { id: 'm1', from: 'them', text: 'Please share your portfolio links.', sentAt: '2025-01-19T16:15:00Z' },
    ],
  });
  const [draft, setDraft] = useState('');

  const thread = messages[activeId] || [];
  const activeConv = conversations.find((c) => c.id === activeId);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const newMsg: MessageItem = {
      id: Math.random().toString(36).slice(2),
      from: 'me',
      text: draft.trim(),
      sentAt: new Date().toISOString(),
    };
    setMessages((prev) => ({ ...prev, [activeId]: [...thread, newMsg] }));
    setDraft('');
  };

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900">Conversations</h2>
        </div>
        <ul className="divide-y divide-gray-200">
          {conversations.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setActiveId(c.id)}
                className={`w-full text-left px-4 py-3 transition-colors ${
                  activeId === c.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                }`}
              >
                <p className="font-medium text-gray-900">{c.name}</p>
                <p className="text-sm text-gray-600 line-clamp-1">{c.lastMessage}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900">{activeConv?.name || 'Messages'}</h2>
        </div>
        <div className="flex-1 p-4 space-y-3 overflow-y-auto">
          {thread.map((m) => (
            <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`${
                m.from === 'me' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'
              } px-3 py-2 rounded-lg max-w-[70%]`}> 
                <p className="text-sm whitespace-pre-wrap">{m.text}</p>
                <p className={`text-[10px] mt-1 ${m.from === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {new Date(m.sentAt).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
          {thread.length === 0 && (
            <div className="text-center text-gray-500 py-8">No messages yet.</div>
          )}
        </div>
        <form onSubmit={sendMessage} className="p-3 border-t border-gray-200 flex items-center space-x-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default MessagesPage;
