import React, { useState } from 'react';
import { Card, Form, Button, Container, Row, Col, InputGroup, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router';
import { GraduationCap, LogIn, Mail, Lock, UserCircle, CheckCircle, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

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
        const userRole = data.role.toLowerCase();

        // Validation for Student/Teacher dropdown match
        if (userRole === 'student' || userRole === 'teacher') {
          if (userRole !== role.toLowerCase()) {
            setError(`Role mismatch. You are registered as ${data.role}.`);
            return;
          }
        }

        console.log(`Login Successful: ${data.name} (${userRole}), Class: ${data.className || 'None'}`);

        setSuccess(`Welcome back, ${data.name}`);

        // CRITICAL: Store in localStorage BEFORE navigating
        // Store session info
        localStorage.setItem('userRole', userRole);
        localStorage.setItem('userName', data.name);
        localStorage.setItem('userId', data.id.toString());
        localStorage.setItem('userEmail', data.email || '');
        localStorage.setItem('userClass', data.className || '');
        localStorage.setItem('userSubject', data.subject || '');
        localStorage.setItem('isAuthenticated', 'true');

        // Trigger a custom event to notify App.js immediately
        window.dispatchEvent(new Event('storage'));

        // Navigate based on the role returned by the backend
        setTimeout(() => {
          if (userRole === 'admin') {
            navigate('/admin-dashboard');
          } else if (userRole === 'counselor') {
            navigate('/counselor-dashboard');
          } else if (userRole === 'teacher') {
            navigate('/teacher-dashboard');
          } else {
            navigate('/student-dashboard');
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
                  <h2 className="fw-bold mb-1 text-dark">Student ERP</h2>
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
                  <Form.Group className="mb-4">
                    <Form.Label className="small fw-bold text-muted text-uppercase">Email Address</Form.Label>
                    <InputGroup className="rounded-pill overflow-hidden border shadow-sm">
                      <InputGroup.Text className="bg-light border-0 ps-3">
                        <Mail size={18} className="text-muted" />
                      </InputGroup.Text>
                      <Form.Control
                        type="email"
                        placeholder="email@example.com"
                        required
                        className="border-0 py-2 focus-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="small fw-bold text-muted text-uppercase">Password</Form.Label>
                    <InputGroup className="rounded-pill overflow-hidden border shadow-sm">
                      <InputGroup.Text className="bg-light border-0 ps-3">
                        <Lock size={18} className="text-muted" />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        placeholder="••••••••"
                        required
                        className="border-0 py-2 focus-none"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="small fw-bold text-muted text-uppercase">Log in as</Form.Label>
                    <InputGroup className="rounded-pill overflow-hidden border shadow-sm">
                      <InputGroup.Text className="bg-light border-0 ps-3">
                        <UserCircle size={18} className="text-muted" />
                      </InputGroup.Text>
                      <Form.Select
                        className="border-0 py-2 focus-none"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                      >
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                      </Form.Select>
                    </InputGroup>
                    <div className="mt-2 text-center">
                      <small className="text-muted italic">Admin/Counselor accounts bypass dropdown selection.</small>
                    </div>
                  </Form.Group>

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
                <small className="text-muted">Secure Student ERP Portal © 2026</small>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;
