import type { Grade } from '@/app/App';

interface GradeTableProps {
  grades: Grade[];
}

export default function GradeTable({ grades }: GradeTableProps) {
  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-800 bg-green-100 border-green-300';
    if (grade.startsWith('B')) return 'text-orange-800 bg-orange-100 border-orange-300';
    if (grade.startsWith('C')) return 'text-yellow-800 bg-yellow-100 border-yellow-300';
    return 'text-red-800 bg-red-100 border-red-300';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
      {/* Desktop View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-900 to-black text-white border-b-4 border-orange-500">
              <th className="px-6 py-4 text-left text-sm font-bold">
                Subject
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold">
                Semester
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold">
                Grade
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {grades.map((grade, index) => (
              <tr key={index} className="hover:bg-orange-50 transition-colors">
                <td className="px-6 py-4 text-gray-900 font-semibold">{grade.subject}</td>
                <td className="px-6 py-4 text-gray-700">{grade.semester}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-4 py-1.5 rounded-lg text-sm font-bold border-2 ${getGradeColor(
                      grade.grade
                    )}`}
                  >
                    {grade.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View - Stacked Cards */}
      <div className="md:hidden divide-y divide-gray-200">
        {grades.map((grade, index) => (
          <div key={index} className="p-5 hover:bg-orange-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div className="font-bold text-gray-900">{grade.subject}</div>
              <span
                className={`inline-flex items-center px-4 py-1.5 rounded-lg text-sm font-bold border-2 ${getGradeColor(
                  grade.grade
                )}`}
              >
                {grade.grade}
              </span>
            </div>
            <div className="text-sm text-gray-600 font-medium">{grade.semester}</div>
          </div>
        ))}
      </div>
    </div>
  );
}