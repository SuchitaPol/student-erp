import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router';
import { 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Twitter,
  ChevronRight
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto border-top border-secondary w-100">
      <Container>
        <Row className="gy-4">
          {/* Brand and Description */}
          <Col lg={4} md={6}>
            <div className="d-flex align-items-center mb-3">
              <div className="bg-gradient-primary p-2 rounded-3 me-2 shadow-sm">
                <GraduationCap size={24} className="text-white" />
              </div>
              <h4 className="fw-bold mb-0 text-gradient">EduSphere ERP</h4>
            </div>
            <p className="text-light opacity-75 mb-4 pe-lg-4">
              EduSphere ERP is a modern system designed to manage students, teachers, 
              attendance, and academic records efficiently. Empowering educational 
              institutions with digital excellence.
            </p>
            <div className="d-flex gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon-circle text-decoration-none">
                <Linkedin size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon-circle text-decoration-none">
                <Github size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon-circle text-decoration-none">
                <Twitter size={18} />
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h5 className="fw-bold mb-4 text-primary">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li className="mb-2">
                <Link to="/" className="text-light opacity-75 text-decoration-none d-flex align-items-center hover-white">
                  <ChevronRight size={14} className="me-1 text-primary" /> Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/login" className="text-light opacity-75 text-decoration-none d-flex align-items-center hover-white">
                  <ChevronRight size={14} className="me-1 text-primary" /> Login
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/register" className="text-light opacity-75 text-decoration-none d-flex align-items-center hover-white">
                  <ChevronRight size={14} className="me-1 text-primary" /> Register
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-light opacity-75 text-decoration-none d-flex align-items-center hover-white">
                  <ChevronRight size={14} className="me-1 text-primary" /> Contact
                </Link>
              </li>
            </ul>
          </Col>

          {/* Organization */}
          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-4 text-primary">Organization</h5>
            <ul className="list-unstyled footer-links text-light opacity-75">
              <li className="mb-2">
                <Link to="/about" className="text-light text-decoration-none d-flex align-items-center hover-white">
                  <ChevronRight size={14} className="me-1 text-primary" /> About Us
                </Link>
              </li>
              <li className="mb-2 d-flex align-items-center">
                <ChevronRight size={14} className="me-1 text-primary" /> Our Mission
              </li>
              <li className="mb-2 d-flex align-items-center">
                <ChevronRight size={14} className="me-1 text-primary" /> Privacy Policy
              </li>
              <li className="mb-2 d-flex align-items-center">
                <ChevronRight size={14} className="me-1 text-primary" /> Terms & Conditions
              </li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-4 text-primary">Contact Info</h5>
            <ul className="list-unstyled text-light opacity-75">
              <li className="mb-3 d-flex align-items-start">
                <MapPin size={20} className="text-primary me-2 flex-shrink-0" />
                <span>Address: Pune, Maharashtra, India</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <Phone size={20} className="text-primary me-2 flex-shrink-0" />
                <span>Phone: +91 9876543210</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <Mail size={20} className="text-primary me-2 flex-shrink-0" />
                <a href="mailto:support@studenterp.com" className="text-light text-decoration-none hover-white">
                  Email: support@studenterp.com
                </a>
              </li>
            </ul>
          </Col>
        </Row>

        <hr className="my-4 border-secondary opacity-50" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-light opacity-50 small">
          <p className="mb-2 mb-md-0">
            &copy; {currentYear} EduSphere ERP Management System. All rights reserved.
          </p>
          <div className="d-flex gap-3">
            <span className="cursor-pointer hover-white transition-all">Sitemap</span>
            <span className="cursor-pointer hover-white transition-all">Cookies</span>
            <span className="cursor-pointer hover-white transition-all">Help Center</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
