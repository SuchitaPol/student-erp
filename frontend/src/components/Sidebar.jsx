import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  MessageSquare, 
  LineChart, 
  LogOut,
  FileText,
  ClipboardList,
  GraduationCap,
  Megaphone,
  Calendar,
  DollarSign,
  BookOpen,
  UserPlus,
  X
} from 'lucide-react';

const Sidebar = ({ role, isOpen, onClose }) => {
  const location = useLocation();

  const menuConfigs = {
    admin: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="me-2" size={20} /> },
      { name: 'Fees Management', path: '/fees', icon: <DollarSign className="me-2" size={20} /> },
      { name: 'Courses', path: '/courses', icon: <BookOpen className="me-2" size={20} /> },
      { name: 'Admission Leads', path: '/admission-leads', icon: <UserPlus className="me-2" size={20} /> },
      { name: 'Attendance', path: '/attendance', icon: <CalendarCheck className="me-2" size={20} /> },
      { name: 'Feedback', path: '/feedback', icon: <MessageSquare className="me-2" size={20} /> },
      { name: 'Reports', path: '/reports', icon: <FileText className="me-2" size={20} /> },
    ],
    teacher: [
      { name: 'Dashboard', path: '/teacher/dashboard', icon: <LayoutDashboard className="me-2" size={20} /> },
      { name: 'Mark Attendance', path: '/attendance', icon: <CalendarCheck className="me-2" size={20} /> },
      { name: 'View Students', path: '/view-students', icon: <Users className="me-2" size={20} /> },
      { name: 'Session Logs', path: '/class-schedules', icon: <Calendar className="me-2" size={20} /> },
      { name: 'Announcements', path: '/announcements', icon: <Megaphone className="me-2" size={20} /> },
      { name: 'Student Progress', path: '/progress', icon: <LineChart className="me-2" size={20} /> },
      { name: 'Feedback', path: '/feedback', icon: <MessageSquare className="me-2" size={20} /> },
    ],
    student: [
      { name: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard className="me-2" size={20} /> },
      { name: 'Timetable', path: '/class-schedules', icon: <Calendar className="me-2" size={20} /> },
      { name: 'Notices', path: '/announcements', icon: <Megaphone className="me-2" size={20} /> },
      { name: 'Attendance', path: '/attendance', icon: <CalendarCheck className="me-2" size={20} /> },
      { name: 'Feedback', path: '/feedback', icon: <MessageSquare className="me-2" size={20} /> },
      { name: 'Progress', path: '/progress', icon: <LineChart className="me-2" size={20} /> },
    ],
    counsellor: [
      { name: 'Dashboard', path: '/counsellor/dashboard', icon: <LayoutDashboard className="me-2" size={20} /> },
      { name: 'Faculty Deployment', path: '/class-schedules', icon: <Calendar className="me-2" size={20} /> },
      { name: 'Counseling Notes', path: '/counseling-notes', icon: <FileText className="me-2" size={20} /> },
      { name: 'Student Directory', path: '/view-students', icon: <Users className="me-2" size={20} /> },
      { name: 'Feedback Inbox', path: '/feedback', icon: <MessageSquare className="me-2" size={20} /> },
    ],
  };

  const currentRole = role ? role.toLowerCase() : '';
  const normalizedRole = currentRole === 'counselor' ? 'counsellor' : currentRole;
  const menuItems = menuConfigs[normalizedRole] || [];

  const handleLogout = () => {
    localStorage.clear();
  };

  return (
    <div className={`dashboard-sidebar d-flex flex-column vh-100 p-3 text-white bg-dark shadow-2xl border-end border-white border-opacity-10 ${isOpen ? 'show' : ''}`} style={{ width: '280px', position: 'fixed', left: 0, top: 0, background: 'linear-gradient(180deg, #1e1b4b 0%, #4c1d95 100%)' }}>
      <div className="d-flex align-items-center justify-content-between mb-4 mt-2 text-white text-decoration-none ps-3">
        <div className="d-flex align-items-center">
          <div className="bg-gradient-primary p-2 rounded-3 me-3 shadow-sm animate-float">
            <GraduationCap className="text-white" size={24} />
          </div>
          <span className="fs-4 fw-bold text-gradient">EduSphere ERP</span>
        </div>
        <button className="btn d-lg-none text-white p-0 border-0 me-2" onClick={onClose}>
          <X size={20} className="opacity-75" />
        </button>
      </div>
      
      <div className="px-3 mb-4">
        <div className="bg-white bg-opacity-10 rounded-4 p-3 glass-morphism border border-white border-opacity-10">
          <small className="text-uppercase tracking-widest opacity-50 fw-bold x-small d-block mb-1">Access Role</small>
          <div className="fw-bold text-white text-uppercase small">{role} Portal</div>
        </div>
      </div>

      <Nav variant="pills" className="flex-column mb-auto px-2">
        {menuItems.map((item) => (
          <Nav.Item key={item.path} className="mb-2">
            <Link 
              to={item.path} 
              className={`nav-link text-white d-flex align-items-center py-3 rounded-4 transition-all ${location.pathname === item.path ? 'bg-gradient-primary shadow-lg active' : 'hover-bg-opacity opacity-75'}`}
              onClick={onClose}
            >
              <span className={`me-3 ${location.pathname === item.path ? 'text-white' : 'text-primary'}`}>{item.icon}</span>
              <span className="fw-semibold small">{item.name}</span>
            </Link>
          </Nav.Item>
        ))}
      </Nav>
      
      <div className="px-2 mt-auto">
        <Link 
          to="/" 
          className="d-flex align-items-center text-white text-decoration-none p-3 rounded-4 hover-bg-danger transition-all opacity-75 hover-opacity-100 mb-2"
          onClick={handleLogout}
        >
          <LogOut className="me-3 text-danger" size={20} />
          <span className="fw-bold small">Sign Out</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
