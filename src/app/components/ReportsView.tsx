import { useState } from 'react';
import { Download, FileText, Users, Award } from 'lucide-react';
import type { Student } from '@/app/App';

interface ReportsViewProps {
  students: Student[];
}

export default function ReportsView({ students }: ReportsViewProps) {
  const [selectedReport, setSelectedReport] = useState<'all' | 'grades' | 'honors'>('all');

  const studentsWithGrades = students.filter((s) => s.grades.length > 0);
  
  // Calculate average grade for each student
  const getAverageGrade = (grades: typeof students[0]['grades']) => {
    if (grades.length === 0) return 0;
    const gradeValues: Record<string, number> = {
      'A+': 4.3, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0,
    };
    const sum = grades.reduce((acc, g) => acc + (gradeValues[g.grade] || 0), 0);
    return sum / grades.length;
  };

  const honorsStudents = students.filter((s) => {
    const avg = getAverageGrade(s.grades);
    return avg >= 3.5;
  });

  const handleExport = (format: 'csv' | 'pdf') => {
    alert(`Exporting ${selectedReport} students report as ${format.toUpperCase()}...`);
  };

  const renderStudentList = (studentList: Student[]) => {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-900 to-black text-white border-b-4 border-orange-500">
                <th className="px-6 py-4 text-left text-sm font-bold">ID</th>
                <th className="px-6 py-4 text-left text-sm font-bold">Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold">Email</th>
                <th className="px-6 py-4 text-left text-sm font-bold">
                  Courses
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold">GPA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {studentList.map((student) => {
                const gpa = getAverageGrade(student.grades);
                return (
                  <tr key={student.id} className="hover:bg-orange-50 transition-colors">
                    <td className="px-6 py-4 text-gray-900 font-semibold">{student.id}</td>
                    <td className="px-6 py-4 text-gray-900 font-semibold">{student.name}</td>
                    <td className="px-6 py-4 text-gray-700">{student.email}</td>
                    <td className="px-6 py-4 text-gray-700 font-semibold">{student.grades.length}</td>
                    <td className="px-6 py-4">
                      {student.grades.length > 0 ? (
                        <span
                          className={`inline-flex px-4 py-1.5 rounded-lg text-sm font-bold border-2 ${
                            gpa >= 3.5
                              ? 'text-green-800 bg-green-100 border-green-300'
                              : gpa >= 3.0
                              ? 'text-orange-800 bg-orange-100 border-orange-300'
                              : gpa >= 2.0
                              ? 'text-yellow-800 bg-yellow-100 border-yellow-300'
                              : 'text-red-800 bg-red-100 border-red-300'
                          }`}
                        >
                          {gpa.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm font-medium">N/A</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="md:hidden divide-y divide-gray-200">
          {studentList.map((student) => {
            const gpa = getAverageGrade(student.grades);
            return (
              <div key={student.id} className="p-5 hover:bg-orange-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-bold text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-600 font-medium">ID: {student.id}</div>
                  </div>
                  {student.grades.length > 0 ? (
                    <span
                      className={`inline-flex px-4 py-1.5 rounded-lg text-sm font-bold border-2 ${
                        gpa >= 3.5
                          ? 'text-green-800 bg-green-100 border-green-300'
                          : gpa >= 3.0
                          ? 'text-orange-800 bg-orange-100 border-orange-300'
                          : gpa >= 2.0
                          ? 'text-yellow-800 bg-yellow-100 border-yellow-300'
                          : 'text-red-800 bg-red-100 border-red-300'
                      }`}
                    >
                      {gpa.toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm font-medium">N/A</span>
                  )}
                </div>
                <div className="text-sm text-gray-600 font-medium">{student.email}</div>
                <div className="text-sm text-gray-600 mt-1 font-medium">
                  Courses: {student.grades.length}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Reports</h2>
        <p className="text-gray-600 mt-1">Generate and view student reports</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6 border-2 border-orange-300 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-10 h-10 text-orange-700" />
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-1">{students.length}</div>
          <div className="text-sm text-gray-800 font-semibold">Total Students</div>
        </div>

        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-6 border-2 border-gray-300 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-10 h-10 text-gray-700" />
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-1">
            {studentsWithGrades.length}
          </div>
          <div className="text-sm text-gray-800 font-semibold">With Grades</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-10 h-10 text-orange-600" />
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-1">
            {honorsStudents.length}
          </div>
          <div className="text-sm text-gray-800 font-semibold">Honors (GPA ≥ 3.5)</div>
        </div>
      </div>

      {/* Report Type Selector */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Select Report Type</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setSelectedReport('all')}
            className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all shadow-md ${
              selectedReport === 'all'
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Students ({students.length})
          </button>
          <button
            onClick={() => setSelectedReport('grades')}
            className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all shadow-md ${
              selectedReport === 'grades'
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Students with Grades ({studentsWithGrades.length})
          </button>
          <button
            onClick={() => setSelectedReport('honors')}
            className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all shadow-md ${
              selectedReport === 'honors'
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Honors Students ({honorsStudents.length})
          </button>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Export Report</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => handleExport('csv')}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-900 transition-all shadow-lg font-semibold"
          >
            <Download className="w-5 h-5" />
            Export as CSV
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg font-semibold"
          >
            <Download className="w-5 h-5" />
            Export as PDF
          </button>
        </div>
      </div>

      {/* Report Display */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {selectedReport === 'all'
            ? 'All Students'
            : selectedReport === 'grades'
            ? 'Students with Grades'
            : 'Honors Students (GPA ≥ 3.5)'}
        </h3>
        {selectedReport === 'all' && renderStudentList(students)}
        {selectedReport === 'grades' && renderStudentList(studentsWithGrades)}
        {selectedReport === 'honors' && renderStudentList(honorsStudents)}
      </div>
    </div>
  );
}