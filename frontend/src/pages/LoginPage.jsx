import React, { useState } from 'react';
import { Card, Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router';
import { GraduationCap, LogIn, Mail, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import FormInput from '../components/FormInput';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      const trimmedEmail = email.trim();
      const trimmedPassword = password.trim();

      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password: trimmedPassword }),
      });

      if (response.ok) {
        const data = await response.json();
        const userRole = data.role.toLowerCase(); // 'admin', 'teacher', 'student', 'counsellor'

        setSuccess(`Welcome back, ${data.name}`);

        // Securely store credentials and JWT token in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('userRole', userRole);
        localStorage.setItem('userName', data.name);
        localStorage.setItem('userEmail', data.email);
        localStorage.setItem('isAuthenticated', 'true');

        // Dispatch storage event to notify layout/header updates
        window.dispatchEvent(new Event('storage'));

        // Automatically redirect users to their role-specific dashboard path
        setTimeout(() => {
          if (userRole === 'admin') {
            navigate('/admin/dashboard');
          } else if (userRole === 'counsellor') {
            navigate('/counsellor/dashboard');
          } else if (userRole === 'teacher') {
            navigate('/teacher/dashboard');
          } else {
            navigate('/student/dashboard');
          }
        }, 1000);
      } else {
        const contentType = response.headers.get("content-type");
        let errorMsg = 'Login failed.';

        if (contentType && contentType.indexOf("application/json") !== -1) {
          const data = await response.json();
          errorMsg = data.error || data.message || errorMsg;
        } else {
          errorMsg = await response.text() || 'Invalid email or password.';
        }
        setError(errorMsg);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Connection error. Please ensure the backend is running.');
    }
  };

  return (
    <div className="py-5 min-vh-100 d-flex align-items-center bg-gradient-hero">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5} xl={4} className="animate-fadeIn">
            <Card className="shadow-2xl border-0 rounded-5 overflow-hidden glass-morphism">
              <div className="p-5" style={{ background: 'rgba(255, 255, 255, 0.9)' }}>
                <div className="text-center mb-4">
                  <div className="d-inline-flex p-3 bg-gradient-primary rounded-circle text-white shadow-lg mb-3 animate-float">
                    <GraduationCap size={48} />
                  </div>
                  <h2 className="fw-bold mb-1 text-dark">EduSphere ERP</h2>
                  <p className="text-muted small text-uppercase tracking-widest">Account Login</p>
                </div>

                {success && (
                  <Alert variant="success" className="rounded-4 border-0 shadow-sm d-flex align-items-center mb-4">
                    <CheckCircle size={20} className="me-2" />
                    {success}
                  </Alert>
                )}

                {error && (
                  <Alert variant="danger" className="rounded-4 border-0 shadow-sm d-flex align-items-center mb-4">
                    <AlertCircle size={20} className="me-2" />
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleLogin}>
                  <FormInput
                    label="Email Address"
                    icon={Mail}
                    type="email"
                    placeholder="email@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <FormInput
                    label="Password"
                    icon={Lock}
                    isPassword
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <div className="d-grid gap-2 mt-5">
                    <Button variant="primary" type="submit" size="lg" className="rounded-pill py-3 fw-bold shadow-sm d-flex align-items-center justify-content-center border-0">
                      <LogIn className="me-2" size={20} /> Login Securely
                    </Button>
                  </div>
                </Form>

                <div className="mt-4 text-center">
                  <p className="small text-muted mb-0">
                    Need an account? <Link to="/register" className="text-primary fw-bold text-decoration-none">Register here</Link>
                  </p>
                </div>
              </div>
              <div className="bg-light p-3 text-center border-top">
                <small className="text-muted">Secure EduSphere ERP Portal © 2026</small>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;
