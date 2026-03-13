import { useState } from 'react';
import { Plus, Trash2, Calendar } from 'lucide-react';
import type { Announcement } from '@/app/App';

interface AnnouncementManagerProps {
  announcements: Announcement[];
  onAddAnnouncement: (announcement: Announcement) => void;
  onDeleteAnnouncement: (announcementId: string) => void;
}

export default function AnnouncementManager({
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
}: AnnouncementManagerProps) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && message) {
      const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        title,
        message,
        date: new Date().toISOString().split('T')[0],
      };
      onAddAnnouncement(newAnnouncement);
      setTitle('');
      setMessage('');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Announcement Manager</h2>
        <p className="text-gray-600 mt-1">Create and manage school announcements</p>
      </div>

      {/* Create Announcement Form */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Post New Announcement</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-bold text-gray-900 mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Spring Semester Registration Opens"
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-base"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter the announcement message..."
              rows={5}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none text-base"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg font-semibold"
          >
            <Plus className="w-5 h-5" />
            Post Announcement
          </button>
        </form>
      </div>

      {/* Announcements List */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Current Announcements ({announcements.length})
        </h3>
        <div className="space-y-4">
          {announcements.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
              <p className="text-gray-500">No announcements posted yet.</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-orange-500 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h4 className="font-bold text-gray-900 text-lg">
                        {announcement.title}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-gray-500 flex-shrink-0 bg-gray-50 px-3 py-1.5 rounded-lg">
                        <Calendar className="w-4 h-4 text-orange-500" />
                        <span className="hidden sm:inline font-medium">{formatDate(announcement.date)}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-4">{announcement.message}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500 sm:hidden">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span className="font-medium">{formatDate(announcement.date)}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => {
                      if (confirm(`Delete announcement: "${announcement.title}"?`)) {
                        onDeleteAnnouncement(announcement.id);
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors font-semibold"
                  >
                    <Trash2 className="w-5 h-5" />
                    Delete Announcement
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}