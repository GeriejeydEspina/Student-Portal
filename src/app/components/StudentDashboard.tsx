import { LogOut, Bell, GraduationCap, BookOpen } from 'lucide-react';
import type { Student, Announcement } from '@/app/App';
import AnnouncementCard from '@/app/components/AnnouncementCard';
import GradeTable from '@/app/components/GradeTable';

interface StudentDashboardProps {
  student: Student;
  announcements: Announcement[];
  onLogout: () => void;
}

export default function StudentDashboard({
  student,
  announcements,
  onLogout,
}: StudentDashboardProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 to-black shadow-lg sticky top-0 z-10 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-2.5 rounded-xl shadow-lg">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Student Portal</h1>
                <p className="text-sm text-orange-200">Welcome, {student.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-white hover:bg-white/10 rounded-xl transition-all border border-white/20"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline font-medium">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 sm:p-8 text-white mb-8 shadow-xl border-b-4 border-orange-700">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            Hello, {student.name.split(' ')[0]}!
          </h2>
          <p className="text-orange-100">
            Student ID: {student.id} | {student.email}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Announcements */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Announcements</h3>
            </div>
            
            <div className="space-y-4">
              {announcements.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
                  <p className="text-gray-500">No announcements at this time.</p>
                </div>
              ) : (
                announcements.map((announcement) => (
                  <AnnouncementCard key={announcement.id} announcement={announcement} />
                ))
              )}
            </div>
          </div>

          {/* Right Column - Quick Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-4 text-lg">Quick Links</h4>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all font-medium"
                >
                  Course Schedule
                </a>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all font-medium"
                >
                  Library Resources
                </a>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all font-medium"
                >
                  Campus Map
                </a>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all font-medium"
                >
                  Support Center
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
              <h4 className="font-bold text-gray-900 mb-2">Need Help?</h4>
              <p className="text-sm text-gray-700 mb-3">
                Contact your academic advisor or visit the student services office.
              </p>
              <a
                href="#"
                className="text-sm text-orange-600 hover:text-orange-700 font-bold hover:underline"
              >
                Get Support →
              </a>
            </div>
          </div>
        </div>

        {/* Academic Performance Section */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-500 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Academic Performance</h3>
          </div>
          <GradeTable grades={student.grades} />
        </div>
      </main>
    </div>
  );
}