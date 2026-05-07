import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import StudentHome from '../components/student/StudentHome';
import StudentProfile from '../components/student/StudentProfile';
import StudentMaterials from '../components/student/StudentMaterials';
import StudentAttendance from '../components/student/StudentAttendance';
import StudentQuiz from '../components/student/StudentQuiz';
import StudentFees from '../components/student/StudentFees';
import StudentSelfStudy from '../components/student/StudentSelfStudy';
import FindEducators from '../components/student/FindEducators';
import Notifications from '../components/common/Notifications';

const BASE = '/student/dashboard';
const navItems = [
  { icon: '🏠', label: 'Home', path: `${BASE}/home` },
  { icon: '👤', label: 'My Profile', path: `${BASE}/profile` },
  { icon: '🔔', label: 'Notifications', path: `${BASE}/notifications` },
  { icon: '📚', label: 'Materials', path: `${BASE}/materials` },
  { icon: '✅', label: 'Attendance', path: `${BASE}/attendance` },
  { icon: '🧠', label: 'Quizzes', path: `${BASE}/quiz` },
  { icon: '💳', label: 'Fees', path: `${BASE}/fees` },
  { icon: '📝', label: 'Self Study', path: `${BASE}/self-study` },
  { icon: '🔍', label: 'Find Educators', path: `${BASE}/find-educators` },
];

export default function StudentDashboard() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar items={navItems} role="student" />
      <main style={{ flex: 1, background: 'var(--bg)', overflowY: 'auto' }}>
        <Routes>
          <Route index element={<Navigate to="home" />} />
          <Route path="home" element={<StudentHome />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="materials" element={<StudentMaterials />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="quiz" element={<StudentQuiz />} />
          <Route path="fees" element={<StudentFees />} />
          <Route path="self-study" element={<StudentSelfStudy />} />
          <Route path="find-educators" element={<FindEducators />} />
        </Routes>
      </main>
    </div>
  );
}
