import { Calendar } from 'lucide-react';
import type { Announcement } from '@/app/App';

interface AnnouncementCardProps {
  announcement: Announcement;
}

export default function AnnouncementCard({ announcement }: AnnouncementCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-orange-500">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h4 className="font-bold text-gray-900 text-lg">{announcement.title}</h4>
        <div className="flex items-center gap-1.5 text-sm text-gray-500 flex-shrink-0 bg-gray-50 px-3 py-1.5 rounded-lg">
          <Calendar className="w-4 h-4 text-orange-500" />
          <span className="hidden sm:inline font-medium">{formatDate(announcement.date)}</span>
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed">{announcement.message}</p>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-1.5 text-sm text-gray-500 sm:hidden">
          <Calendar className="w-4 h-4 text-orange-500" />
          <span className="font-medium">{formatDate(announcement.date)}</span>
        </div>
      </div>
    </div>
  );
}