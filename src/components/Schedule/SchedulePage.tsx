import React, { useState } from 'react';

interface EventItem {
  id: string;
  title: string;
  date: string; // ISO string
  description?: string;
}

const SchedulePage: React.FC = () => {
  const [events, setEvents] = useState<EventItem[]>([
    { id: '1', title: 'Mentor 1:1', date: '2025-01-25T10:00:00Z', description: 'Weekly sync with mentor' },
    { id: '2', title: 'Sprint Review', date: '2025-01-28T14:00:00Z', description: 'Share progress and next goals' },
  ]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [desc, setDesc] = useState('');

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;
    const newEvent: EventItem = {
      id: Math.random().toString(36).slice(2),
      title,
      date: new Date(date).toISOString(),
      description: desc || undefined,
    };
    setEvents((prev) => [...prev, newEvent]);
    setTitle('');
    setDate('');
    setDesc('');
  };

  const upcoming = [...events].sort((a, b) => +new Date(a.date) - +new Date(b.date));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Schedule</h1>
        <p className="text-gray-600">Manage your upcoming meetings and important dates.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
          {upcoming.length === 0 ? (
            <div className="text-gray-600">No events scheduled.</div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {upcoming.map((ev) => (
                <li key={ev.id} className="py-4 flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{ev.title}</p>
                    <p className="text-sm text-gray-600">{new Date(ev.date).toLocaleString()}</p>
                    {ev.description && (
                      <p className="text-sm text-gray-600 mt-1">{ev.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Event</h2>
          <form onSubmit={addEvent} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Team Standup"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
              <input
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Optional details"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              disabled={!title || !date}
            >
              Add to Schedule
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
