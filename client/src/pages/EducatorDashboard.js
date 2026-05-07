import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Notifications from '../components/common/Notifications';
import EducatorHome from '../components/educator/EducatorHome';
import EducatorProfile from '../components/educator/EducatorProfile';
import EducatorStudents from '../components/educator/EducatorStudents';
import EducatorAttendance from '../components/educator/EducatorAttendance';
import EducatorContent from '../components/educator/EducatorContent';
import EducatorQuiz from '../components/educator/EducatorQuiz';
import EducatorFees from '../components/educator/EducatorFees';
import EducatorNotifications from '../components/educator/EducatorNotifications';

const BASE = '/educator/dashboard';
const navItems = [
  { icon: '🏠', label: 'Home', path: `${BASE}/home` },
  { icon: '👤', label: 'My Profile', path: `${BASE}/profile` },
  { icon: '🔔', label: 'Notifications', path: `${BASE}/notifications` },
  { icon: '👥', label: 'My Students', path: `${BASE}/students` },
  { icon: '✅', label: 'Attendance', path: `${BASE}/attendance` },
  { icon: '📁', label: 'Content', path: `${BASE}/content` },
  { icon: '🧠', label: 'Quiz', path: `${BASE}/quiz` },
  { icon: '💳', label: 'Fees', path: `${BASE}/fees` },
  { icon: '📢', label: 'Announce', path: `${BASE}/announce` },
];

export default function EducatorDashboard() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar items={navItems} role="educator" />
      <main style={{ flex: 1, background: 'var(--bg)', overflowY: 'auto' }}>
        <Routes>
          <Route index element={<Navigate to="home" />} />
          <Route path="home" element={<EducatorHome />} />
          <Route path="profile" element={<EducatorProfile />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="students" element={<EducatorStudents />} />
          <Route path="attendance" element={<EducatorAttendance />} />
          <Route path="content" element={<EducatorContent />} />
          <Route path="quiz" element={<EducatorQuiz />} />
          <Route path="fees" element={<EducatorFees />} />
          <Route path="announce" element={<EducatorNotifications />} />
        </Routes>
      </main>
    </div>
  );
}
