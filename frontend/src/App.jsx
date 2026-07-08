import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CounselorDashboard from './pages/CounselorDashboard';
import AttendancePage from './pages/AttendancePage';
import FeedbackPage from './pages/FeedbackPage';
import ProgressPage from './pages/ProgressPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import ClassSchedulePage from './pages/ClassSchedulePage';
import ManageStudents from './pages/ManageStudents';
import ManageTeachers from './pages/ManageTeachers';
import ViewStudents from './pages/ViewStudents';
import CounselingNotesPage from './pages/CounselingNotesPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// 1. Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // If trying to access unauthorized dashboard, redirect to their OWN dashboard
    return <Navigate to={`/${userRole}-dashboard`} replace />;
  }

  return children;
};

// Placeholder for routes not yet implemented
const ComingSoon = ({ title }) => (
  <div className="p-5 text-center">
    <h2 className="fw-bold">{title}</h2>
    <p className="text-muted">This module is currently under development.</p>
  </div>
);

function App() {
  const [role, setRole] = useState(localStorage.getItem('userRole'));

  useEffect(() => {
    const syncRole = () => {
      const currentRole = localStorage.getItem('userRole');
      setRole(currentRole);
    };

    // Listen for local changes (same tab) and cross-tab changes
    window.addEventListener('storage', syncRole);
    
    return () => {
      window.removeEventListener('storage', syncRole);
    };
  }, []);

  return (
    <Router>
      <Layout role={role}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Admin Specific Routes */}
          <Route path="/admin-dashboard" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/manage-students" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageStudents />
            </ProtectedRoute>
          } />
          <Route path="/manage-teachers" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageTeachers />
            </ProtectedRoute>
          } />
          <Route path="/reports" element={
            <ProtectedRoute allowedRoles={['admin', 'counselor']}>
              <ComingSoon title="System Reports" />
            </ProtectedRoute>
          } />
          <Route path="/fees" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ComingSoon title="Fees Management" />
            </ProtectedRoute>
          } />
          <Route path="/courses" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ComingSoon title="Courses" />
            </ProtectedRoute>
          } />
          <Route path="/admission-leads" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ComingSoon title="Admission Leads" />
            </ProtectedRoute>
          } />

          {/* Teacher Specific Routes */}
          <Route path="/teacher-dashboard" element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <TeacherDashboard />
            </ProtectedRoute>
          } />
          <Route path="/view-students" element={
            <ProtectedRoute allowedRoles={['teacher', 'admin', 'counselor']}>
              <ViewStudents />
            </ProtectedRoute>
          } />

          {/* Student Specific Routes */}
          <Route path="/student-dashboard" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentDashboard />
            </ProtectedRoute>
          } />

          {/* Counselor Specific Routes */}
          <Route path="/counselor-dashboard" element={
            <ProtectedRoute allowedRoles={['counselor']}>
              <CounselorDashboard />
            </ProtectedRoute>
          } />
          <Route path="/counseling-notes" element={
            <ProtectedRoute allowedRoles={['counselor']}>
              <CounselingNotesPage />
            </ProtectedRoute>
          } />
          
          {/* Shared Protected Routes */}
          <Route path="/attendance" element={
            <ProtectedRoute>
              <AttendancePage />
            </ProtectedRoute>
          } />
          <Route path="/feedback" element={
            <ProtectedRoute>
              <FeedbackPage />
            </ProtectedRoute>
          } />
          <Route path="/progress" element={
            <ProtectedRoute>
              <ProgressPage />
            </ProtectedRoute>
          } />
          <Route path="/announcements" element={
            <ProtectedRoute>
              <AnnouncementsPage />
            </ProtectedRoute>
          } />
          <Route path="/class-schedules" element={
            <ProtectedRoute>
              <ClassSchedulePage />
            </ProtectedRoute>
          } />
          
          {/* Global Fallback Logic */}
          <Route path="*" element={
            <Navigate to={
              localStorage.getItem('isAuthenticated') === 'true' 
                ? `/${localStorage.getItem('userRole')}-dashboard` 
                : "/login"
            } replace />
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
