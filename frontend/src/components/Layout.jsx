import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLocation } from 'react-router';

const Layout = ({ children, role }) => {
  const location = useLocation();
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
      <Sidebar role={role} />
      <main className="flex-grow-1 p-4" style={{ marginLeft: '280px' }}>
        <div className="container-fluid">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
