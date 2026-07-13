import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLocation } from 'react-router';
import { Menu } from 'lucide-react';

const Layout = ({ children, role }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const publicPaths = ['/', '/login', '/register', '/about', '/contact'];
  const isPublicPage = publicPaths.includes(location.pathname) || location.pathname === '';
  const isHomePage = location.pathname === '/';

  if (isPublicPage) {
    return (
      <div className="min-vh-100 d-flex flex-column bg-white">
        <Navbar />
        <main className="flex-grow-1">
          {children}
        </main>
        {isHomePage && <Footer />}
      </div>
    );
  }

  return (
    <div className="d-flex bg-main-dashboard min-vh-100">
      {/* Mobile Header */}
      <div className="dashboard-mobile-header fixed-top bg-white border-bottom d-flex align-items-center justify-content-between px-3 py-2 w-100" style={{ height: '60px', zIndex: 1030 }}>
        <button className="btn p-1 text-dark border-0" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu size={24} />
        </button>
        <span className="fs-5 fw-bold text-gradient">EduSphere ERP</span>
        <div style={{ width: '24px' }}></div>
      </div>

      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)}></div>}

      <Sidebar role={role} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="dashboard-main flex-grow-1 p-4" style={{ marginLeft: '280px' }}>
        <div className="container-fluid">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
