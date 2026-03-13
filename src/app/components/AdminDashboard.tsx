import { useState } from 'react';
import { LogOut, Users, BookOpen, Bell, FileText, GraduationCap } from 'lucide-react';
import type { Student, Announcement } from '@/app/App';
import StudentRecordsTable from '@/app/components/StudentRecordsTable';
import GradeManagement from '@/app/components/GradeManagement';
import AnnouncementManager from '@/app/components/AnnouncementManager';
import ReportsView from '@/app/components/ReportsView';

interface AdminDashboardProps {
  students: Student[];
  announcements: Announcement[];
  onLogout: () => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
  onAddStudent: (student: Student) => void;
  onAddAnnouncement: (announcement: Announcement) => void;
  onDeleteAnnouncement: (announcementId: string) => void;
}

type ActiveTab = 'records' | 'grades' | 'announcements' | 'reports';

export default function AdminDashboard({
  students,
  announcements,
  onLogout,
  onUpdateStudent,
  onDeleteStudent,
  onAddStudent,
  onAddAnnouncement,
  onDeleteAnnouncement,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('records');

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
                <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-sm text-orange-200">Management Portal</p>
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

      {/* Navigation Tabs */}
      <div className="bg-white border-b-2 border-gray-100 sticky top-[72px] z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('records')}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 font-semibold text-sm transition-all whitespace-nowrap ${
                activeTab === 'records'
                  ? 'border-orange-500 text-orange-600 bg-orange-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-200'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Student Records</span>
            </button>
            <button
              onClick={() => setActiveTab('grades')}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 font-semibold text-sm transition-all whitespace-nowrap ${
                activeTab === 'grades'
                  ? 'border-orange-500 text-orange-600 bg-orange-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-200'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Grade Management</span>
            </button>
            <button
              onClick={() => setActiveTab('announcements')}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 font-semibold text-sm transition-all whitespace-nowrap ${
                activeTab === 'announcements'
                  ? 'border-orange-500 text-orange-600 bg-orange-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-200'
              }`}
            >
              <Bell className="w-5 h-5" />
              <span>Announcements</span>
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 font-semibold text-sm transition-all whitespace-nowrap ${
                activeTab === 'reports'
                  ? 'border-orange-500 text-orange-600 bg-orange-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-200'
              }`}
            >
              <FileText className="w-5 h-5" />
              <span>Reports</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'records' && (
          <StudentRecordsTable
            students={students}
            onUpdateStudent={onUpdateStudent}
            onDeleteStudent={onDeleteStudent}
            onAddStudent={onAddStudent}
          />
        )}
        {activeTab === 'grades' && (
          <GradeManagement
            students={students}
            onUpdateStudent={onUpdateStudent}
          />
        )}
        {activeTab === 'announcements' && (
          <AnnouncementManager
            announcements={announcements}
            onAddAnnouncement={onAddAnnouncement}
            onDeleteAnnouncement={onDeleteAnnouncement}
          />
        )}
        {activeTab === 'reports' && <ReportsView students={students} />}
      </main>
    </div>
  );
}