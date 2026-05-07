import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Notifications from '../components/common/Notifications';
import ParentHome from '../components/parent/ParentHome';
import ParentChild from '../components/parent/ParentChild';
import ParentAttendance from '../components/parent/ParentAttendance';
import ParentFees from '../components/parent/ParentFees';

const BASE = '/parent/dashboard';
const navItems = [
  { icon: '🏠', label: 'Home', path: `${BASE}/home` },
  { icon: '👶', label: "My Child", path: `${BASE}/child` },
  { icon: '🔔', label: 'Notifications', path: `${BASE}/notifications` },
  { icon: '✅', label: 'Attendance', path: `${BASE}/attendance` },
  { icon: '💳', label: 'Fees', path: `${BASE}/fees` },
];

export default function ParentDashboard() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar items={navItems} role="parent" />
      <main style={{ flex: 1, background: 'var(--bg)', overflowY: 'auto' }}>
        <Routes>
          <Route index element={<Navigate to="home" />} />
          <Route path="home" element={<ParentHome />} />
          <Route path="child" element={<ParentChild />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="attendance" element={<ParentAttendance />} />
          <Route path="fees" element={<ParentFees />} />
        </Routes>
      </main>
    </div>
  );
}
