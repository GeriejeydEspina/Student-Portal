import { useState } from 'react';
import { Plus, Trash2, Save, X } from 'lucide-react';
import type { Student, Grade } from '@/app/App';

interface GradeManagementProps {
  students: Student[];
  onUpdateStudent: (student: Student) => void;
}

export default function GradeManagement({ students, onUpdateStudent }: GradeManagementProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    students.length > 0 ? students[0].id : ''
  );
  const [isAddingGrade, setIsAddingGrade] = useState(false);
  const [newGrade, setNewGrade] = useState<Grade>({
    subject: '',
    semester: 'Fall 2025',
    grade: 'A',
  });

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  const handleAddGrade = () => {
    if (selectedStudent && newGrade.subject) {
      onUpdateStudent({
        ...selectedStudent,
        grades: [...selectedStudent.grades, newGrade],
      });
      setNewGrade({ subject: '', semester: 'Fall 2025', grade: 'A' });
      setIsAddingGrade(false);
    }
  };

  const handleDeleteGrade = (index: number) => {
    if (selectedStudent) {
      const updatedGrades = selectedStudent.grades.filter((_, i) => i !== index);
      onUpdateStudent({
        ...selectedStudent,
        grades: updatedGrades,
      });
    }
  };

  const handleUpdateGrade = (index: number, updatedGrade: Grade) => {
    if (selectedStudent) {
      const updatedGrades = selectedStudent.grades.map((g, i) =>
        i === index ? updatedGrade : g
      );
      onUpdateStudent({
        ...selectedStudent,
        grades: updatedGrades,
      });
    }
  };

  const gradeOptions = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'];
  const semesterOptions = [
    'Fall 2025',
    'Spring 2026',
    'Summer 2026',
    'Fall 2026',
    'Spring 2027',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Grade Management</h2>
        <p className="text-gray-600 mt-1">Upload and edit student grades</p>
      </div>

      {/* Student Selector */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <label htmlFor="studentSelect" className="block text-sm font-bold text-gray-900 mb-2">
          Select Student
        </label>
        <select
          id="studentSelect"
          value={selectedStudentId}
          onChange={(e) => setSelectedStudentId(e.target.value)}
          className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-base font-medium"
        >
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name} (ID: {student.id})
            </option>
          ))}
        </select>
      </div>

      {selectedStudent && (
        <>
          {/* Student Info */}
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-gray-700 font-medium">Student Name</div>
                <div className="font-bold text-gray-900 mt-1">{selectedStudent.name}</div>
              </div>
              <div>
                <div className="text-sm text-gray-700 font-medium">Student ID</div>
                <div className="font-bold text-gray-900 mt-1">{selectedStudent.id}</div>
              </div>
              <div>
                <div className="text-sm text-gray-700 font-medium">Email</div>
                <div className="font-bold text-gray-900 mt-1">{selectedStudent.email}</div>
              </div>
            </div>
          </div>

          {/* Add Grade Button */}
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">
              Grades ({selectedStudent.grades.length})
            </h3>
            <button
              onClick={() => setIsAddingGrade(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add Grade
            </button>
          </div>

          {/* Grades List */}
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
                    <th className="px-6 py-4 text-left text-sm font-bold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {isAddingGrade && (
                    <tr className="bg-blue-50">
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={newGrade.subject}
                          onChange={(e) =>
                            setNewGrade({ ...newGrade, subject: e.target.value })
                          }
                          placeholder="e.g., Mathematics"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={newGrade.semester}
                          onChange={(e) =>
                            setNewGrade({ ...newGrade, semester: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                          {semesterOptions.map((sem) => (
                            <option key={sem} value={sem}>
                              {sem}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={newGrade.grade}
                          onChange={(e) => setNewGrade({ ...newGrade, grade: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                          {gradeOptions.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={handleAddGrade}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Save"
                          >
                            <Save className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => {
                              setIsAddingGrade(false);
                              setNewGrade({ subject: '', semester: 'Fall 2025', grade: 'A' });
                            }}
                            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Cancel"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                  {selectedStudent.grades.map((grade, index) => (
                    <GradeRow
                      key={index}
                      grade={grade}
                      index={index}
                      onUpdate={handleUpdateGrade}
                      onDelete={handleDeleteGrade}
                      gradeOptions={gradeOptions}
                      semesterOptions={semesterOptions}
                    />
                  ))}
                  {!isAddingGrade && selectedStudent.grades.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        No grades added yet. Click "Add Grade" to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="md:hidden divide-y divide-gray-200">
              {isAddingGrade && (
                <div className="p-4 bg-blue-50">
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={newGrade.subject}
                      onChange={(e) => setNewGrade({ ...newGrade, subject: e.target.value })}
                      placeholder="Subject"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <select
                      value={newGrade.semester}
                      onChange={(e) => setNewGrade({ ...newGrade, semester: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      {semesterOptions.map((sem) => (
                        <option key={sem} value={sem}>
                          {sem}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newGrade.grade}
                      onChange={(e) => setNewGrade({ ...newGrade, grade: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      {gradeOptions.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddGrade}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Save className="w-5 h-5" />
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setIsAddingGrade(false);
                          setNewGrade({ subject: '', semester: 'Fall 2025', grade: 'A' });
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <X className="w-5 h-5" />
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {selectedStudent.grades.map((grade, index) => (
                <GradeCardMobile
                  key={index}
                  grade={grade}
                  index={index}
                  onUpdate={handleUpdateGrade}
                  onDelete={handleDeleteGrade}
                  gradeOptions={gradeOptions}
                  semesterOptions={semesterOptions}
                />
              ))}
              {!isAddingGrade && selectedStudent.grades.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                  No grades added yet. Click "Add Grade" to get started.
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

interface GradeRowProps {
  grade: Grade;
  index: number;
  onUpdate: (index: number, grade: Grade) => void;
  onDelete: (index: number) => void;
  gradeOptions: string[];
  semesterOptions: string[];
}

function GradeRow({
  grade,
  index,
  onUpdate,
  onDelete,
  gradeOptions,
  semesterOptions,
}: GradeRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedGrade, setEditedGrade] = useState(grade);

  const handleSave = () => {
    onUpdate(index, editedGrade);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedGrade(grade);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <tr className="bg-amber-50">
        <td className="px-6 py-4">
          <input
            type="text"
            value={editedGrade.subject}
            onChange={(e) => setEditedGrade({ ...editedGrade, subject: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </td>
        <td className="px-6 py-4">
          <select
            value={editedGrade.semester}
            onChange={(e) => setEditedGrade({ ...editedGrade, semester: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {semesterOptions.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </td>
        <td className="px-6 py-4">
          <select
            value={editedGrade.grade}
            onChange={(e) => setEditedGrade({ ...editedGrade, grade: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {gradeOptions.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </td>
        <td className="px-6 py-4">
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Save"
            >
              <Save className="w-5 h-5" />
            </button>
            <button
              onClick={handleCancel}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Cancel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 text-gray-900 font-semibold">{grade.subject}</td>
      <td className="px-6 py-4 text-gray-700">{grade.semester}</td>
      <td className="px-6 py-4">
        <span className="inline-flex px-4 py-1.5 text-sm font-bold text-orange-700 bg-orange-100 rounded-lg border-2 border-orange-300">
          {grade.grade}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Plus className="w-5 h-5 rotate-45" />
          </button>
          <button
            onClick={() => {
              if (confirm(`Delete ${grade.subject} grade?`)) {
                onDelete(index);
              }
            }}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function GradeCardMobile({
  grade,
  index,
  onUpdate,
  onDelete,
  gradeOptions,
  semesterOptions,
}: GradeRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedGrade, setEditedGrade] = useState(grade);

  const handleSave = () => {
    onUpdate(index, editedGrade);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedGrade(grade);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="p-4 bg-amber-50">
        <div className="space-y-3">
          <input
            type="text"
            value={editedGrade.subject}
            onChange={(e) => setEditedGrade({ ...editedGrade, subject: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <select
            value={editedGrade.semester}
            onChange={(e) => setEditedGrade({ ...editedGrade, semester: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {semesterOptions.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
          <select
            value={editedGrade.grade}
            onChange={(e) => setEditedGrade({ ...editedGrade, grade: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {gradeOptions.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Save className="w-5 h-5" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="font-semibold text-gray-900">{grade.subject}</div>
          <div className="text-sm text-gray-600">{grade.semester}</div>
        </div>
        <span className="inline-flex px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full">
          {grade.grade}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setIsEditing(true)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
        >
          <Plus className="w-5 h-5 rotate-45" />
          Edit
        </button>
        <button
          onClick={() => {
            if (confirm(`Delete ${grade.subject} grade?`)) {
              onDelete(index);
            }
          }}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
          Delete
        </button>
      </div>
    </div>
  );
}