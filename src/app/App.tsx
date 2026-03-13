import { useState } from 'react';
import LoginPage from '@/app/components/LoginPage';
import StudentDashboard from '@/app/components/StudentDashboard';
import AdminDashboard from '@/app/components/AdminDashboard';

// Types
export interface Student {
  id: string;
  name: string;
  email: string;
  role: string;
  pin: string;
  grades: Grade[];
}

export interface Grade {
  subject: string;
  semester: string;
  grade: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
}

// Sample data - 20 students
const initialStudents: Student[] = [
  {
    id: '56845',
    name: 'Emma Thompson',
    email: 'emma.thompson@school.edu',
    role: 'Student',
    pin: '123456',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A+' },
    ],
  },
  {
    id: '56846',
    name: 'James Wilson',
    email: 'james.wilson@school.edu',
    role: 'Student',
    pin: '234567',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A' },
    ],
  },
  {
    id: '56847',
    name: 'Sophia Martinez',
    email: 'sophia.martinez@school.edu',
    role: 'Student',
    pin: '345678',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A+' },
    ],
  },
  {
    id: '56848',
    name: 'Liam Anderson',
    email: 'liam.anderson@school.edu',
    role: 'Student',
    pin: '456789',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'B+' },
    ],
  },
  {
    id: '56849',
    name: 'Olivia Davis',
    email: 'olivia.davis@school.edu',
    role: 'Student',
    pin: '567890',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A' },
    ],
  },
  {
    id: '56850',
    name: 'Noah Johnson',
    email: 'noah.johnson@school.edu',
    role: 'Student',
    pin: '678901',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'C+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'C' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B-' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'B' },
    ],
  },
  {
    id: '56851',
    name: 'Ava Brown',
    email: 'ava.brown@school.edu',
    role: 'Student',
    pin: '789012',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B-' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A-' },
    ],
  },
  {
    id: '56852',
    name: 'Ethan Taylor',
    email: 'ethan.taylor@school.edu',
    role: 'Student',
    pin: '890123',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A+' },
    ],
  },
  {
    id: '56853',
    name: 'Isabella Garcia',
    email: 'isabella.garcia@school.edu',
    role: 'Student',
    pin: '901234',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A' },
    ],
  },
  {
    id: '56854',
    name: 'Mason Rodriguez',
    email: 'mason.rodriguez@school.edu',
    role: 'Student',
    pin: '012345',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B-' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'C+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B' },
      { subject: 'History', semester: 'Fall 2025', grade: 'C' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'B+' },
    ],
  },
  {
    id: '56855',
    name: 'Mia Lee',
    email: 'mia.lee@school.edu',
    role: 'Student',
    pin: '112233',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A+' },
    ],
  },
  {
    id: '56856',
    name: 'Lucas White',
    email: 'lucas.white@school.edu',
    role: 'Student',
    pin: '223344',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'B' },
    ],
  },
  {
    id: '56857',
    name: 'Charlotte Harris',
    email: 'charlotte.harris@school.edu',
    role: 'Student',
    pin: '334455',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A-' },
    ],
  },
  {
    id: '56858',
    name: 'Benjamin Clark',
    email: 'benjamin.clark@school.edu',
    role: 'Student',
    pin: '445566',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'C' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B-' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'C+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'B-' },
    ],
  },
  {
    id: '56859',
    name: 'Amelia Lewis',
    email: 'amelia.lewis@school.edu',
    role: 'Student',
    pin: '556677',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A' },
    ],
  },
  {
    id: '56860',
    name: 'Elijah Walker',
    email: 'elijah.walker@school.edu',
    role: 'Student',
    pin: '667788',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B-' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A-' },
    ],
  },
  {
    id: '56861',
    name: 'Harper Young',
    email: 'harper.young@school.edu',
    role: 'Student',
    pin: '778899',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A+' },
    ],
  },
  {
    id: '56862',
    name: 'Alexander King',
    email: 'alexander.king@school.edu',
    role: 'Student',
    pin: '889900',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B-' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'C+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'B' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'B' },
    ],
  },
  {
    id: '56863',
    name: 'Evelyn Scott',
    email: 'evelyn.scott@school.edu',
    role: 'Student',
    pin: '990011',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'A' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'A+' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'History', semester: 'Fall 2025', grade: 'A' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A' },
    ],
  },
  {
    id: '56864',
    name: 'Daniel Green',
    email: 'daniel.green@school.edu',
    role: 'Student',
    pin: '101112',
    grades: [
      { subject: 'Mathematics', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'English Literature', semester: 'Fall 2025', grade: 'B' },
      { subject: 'Physics', semester: 'Fall 2025', grade: 'A-' },
      { subject: 'History', semester: 'Fall 2025', grade: 'B+' },
      { subject: 'Computer Science', semester: 'Fall 2025', grade: 'A' },
    ],
  },
];

const initialAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Spring Semester Registration Opens',
    message: 'Registration for Spring 2026 semester will begin on February 10th. Please review course offerings and meet with your academic advisor before registration opens.',
    date: '2026-01-28',
  },
  {
    id: '2',
    title: 'Winter Break Library Hours',
    message: 'The library will operate on reduced hours during winter break (February 15-28). Monday-Friday: 9am-5pm. Closed on weekends.',
    date: '2026-01-25',
  },
  {
    id: '3',
    title: 'Career Fair - February 20th',
    message: 'Join us for the annual Career Fair on February 20th from 10am-3pm in the Student Center. Over 50 employers will be present. Professional attire recommended.',
    date: '2026-01-22',
  },
  {
    id: '4',
    title: 'Flu Shot Clinic Available',
    message: 'Free flu shots are available at the Health Center. Walk-ins welcome Monday-Friday, 8am-4pm. Protect yourself and others - get vaccinated today!',
    date: '2026-01-20',
  },
  {
    id: '5',
    title: 'Campus Safety Reminder',
    message: 'Please remember to keep your student ID visible at all times on campus. Report any suspicious activity to Campus Security at ext. 2911.',
    date: '2026-01-15',
  },
];

export default function App() {
  const [authState, setAuthState] = useState<{
    isAuthenticated: boolean;
    userType: 'student' | 'admin' | null;
    userId: string | null;
  }>({
    isAuthenticated: false,
    userType: null,
    userId: null,
  });

  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);

  const handleLogin = (userType: 'student' | 'admin', userId?: string) => {
    setAuthState({
      isAuthenticated: true,
      userType,
      userId: userId || null,
    });
  };

  const handleLogout = () => {
    setAuthState({
      isAuthenticated: false,
      userType: null,
      userId: null,
    });
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  };

  const handleAddStudent = (newStudent: Student) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const handleAddAnnouncement = (announcement: Announcement) => {
    setAnnouncements((prev) => [announcement, ...prev]);
  };

  const handleDeleteAnnouncement = (announcementId: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== announcementId));
  };

  if (!authState.isAuthenticated) {
    return <LoginPage onLogin={handleLogin} students={students} />;
  }

  if (authState.userType === 'student' && authState.userId) {
    const currentStudent = students.find((s) => s.id === authState.userId);
    if (!currentStudent) {
      handleLogout();
      return null;
    }
    return (
      <StudentDashboard
        student={currentStudent}
        announcements={announcements}
        onLogout={handleLogout}
      />
    );
  }

  if (authState.userType === 'admin') {
    return (
      <AdminDashboard
        students={students}
        announcements={announcements}
        onLogout={handleLogout}
        onUpdateStudent={handleUpdateStudent}
        onDeleteStudent={handleDeleteStudent}
        onAddStudent={handleAddStudent}
        onAddAnnouncement={handleAddAnnouncement}
        onDeleteAnnouncement={handleDeleteAnnouncement}
      />
    );
  }

  return null;
}
