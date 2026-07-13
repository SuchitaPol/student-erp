import React from 'react';
import { Link, useLocation } from 'react-router';
import { Container, Nav, Navbar as BootstrapNavbar, Button } from 'react-bootstrap';
import { GraduationCap } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');

  return (
    <BootstrapNavbar bg="white" expand="lg" className="shadow-sm sticky-top py-3 glass-morphism border-bottom border-white border-opacity-10">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold">
          <div className="bg-gradient-primary p-2 rounded-3 me-2 shadow-sm">
            <GraduationCap size={24} className="text-white" />
          </div>
          <span className="text-gradient fs-4">EduSphere ERP</span>
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center fw-semibold">
            <Nav.Link as={Link} to="/" active={location.pathname === '/'} className="px-3 hover-text-primary">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" active={location.pathname === '/about'} className="px-3 hover-text-primary">About</Nav.Link>
            <Nav.Link as={Link} to="/contact" active={location.pathname === '/contact'} className="px-3 hover-text-primary">Contact</Nav.Link>
            
            <div className="ms-lg-4 d-flex gap-2 align-items-center mt-3 mt-lg-0">
              <Nav.Link as={Link} to="/login" className="p-0">
                <Button variant="link" className="text-decoration-none text-dark px-4 fw-bold">Login</Button>
              </Nav.Link>
              <Nav.Link as={Link} to="/register" className="p-0">
                <Button className="btn-vibrant rounded-pill px-4 shadow-sm fw-bold">Join Now</Button>
              </Nav.Link>
            </div>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
