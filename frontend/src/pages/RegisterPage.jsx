import React, { useState } from 'react';
import { Card, Form, Button, Container, Row, Col, InputGroup, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router';
import { GraduationCap, User, Mail, Lock, UserCircle, CheckCircle } from 'lucide-react';
import FormInput from '../components/FormInput';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState('');
  const [success, setSubmitted] = useState(false);



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setError('');

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: formData.role
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        const contentType = response.headers.get("content-type");
        let errorMsg = 'Registration failed.';

        if (contentType && contentType.indexOf("application/json") !== -1) {
          const data = await response.json();
          errorMsg = data.error || data.message || errorMsg;
        } else {
          errorMsg = await response.text() || errorMsg;
        }
        setError(errorMsg);
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError('Connection error. Please ensure the backend is running.');
    }
  };

  return (
    <div className="py-5 min-vh-100 d-flex align-items-center bg-gradient-hero">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6} xl={5} className="animate-fadeIn">
            <Card className="shadow-2xl border-0 rounded-5 overflow-hidden glass-morphism">
              <div className="p-5" style={{ background: 'rgba(255, 255, 255, 0.9)' }}>
                <div className="text-center mb-4">
                  <div className="d-inline-flex p-3 bg-gradient-primary rounded-circle text-white shadow-lg mb-3 animate-float">
                    <GraduationCap size={40} />
                  </div>
                  <h2 className="fw-bold mb-1 text-dark">Create Account</h2>
                  <p className="text-muted small text-uppercase tracking-widest">Join the EduSphere ERP community</p>
                </div>

                {success && (
                  <Alert variant="success" className="rounded-4 border-0 shadow-sm d-flex align-items-center mb-4 animate-fade-in">
                    <CheckCircle size={24} className="me-2" />
                    Account created successfully! Redirecting to login...
                  </Alert>
                )}

                {error && (
                  <Alert variant="danger" className="rounded-4 border-0 shadow-sm mb-4">
                    {error}
                  </Alert>
                )}

                <Form noValidate validated={validated} onSubmit={handleSubmit}>
                  <FormInput
                    label="Full Name"
                    icon={User}
                    name="fullName"
                    placeholder="John Doe"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                  />

                  <FormInput
                    label="Email Address"
                    icon={Mail}
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <Row>
                    <Col md={6}>
                      <FormInput
                        label="Password"
                        icon={Lock}
                        isPassword
                        name="password"
                        placeholder="••••••••"
                        required
                        value={formData.password}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col md={6}>
                      <FormInput
                        label="Confirm"
                        icon={Lock}
                        isPassword
                        name="confirmPassword"
                        placeholder="••••••••"
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-bold text-muted text-uppercase">Register As</Form.Label>
                    <InputGroup className="rounded-pill overflow-hidden border shadow-sm">
                      <InputGroup.Text className="bg-light border-0 ps-3">
                        <UserCircle size={18} className="text-muted" />
                      </InputGroup.Text>
                      <Form.Select
                        name="role"
                        className="border-0 py-2 focus-none"
                        value={formData.role}
                        onChange={handleChange}
                      >
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                        <option value="counselor">Counselor</option>
                      </Form.Select>
                    </InputGroup>
                  </Form.Group>



                  <div className="d-grid gap-2">
                    <Button variant="primary" type="submit" size="lg" className="rounded-pill py-3 fw-bold shadow-sm">
                      Register Now
                    </Button>
                  </div>
                </Form>

                <div className="mt-4 text-center">
                  <p className="small text-muted mb-0">
                    Already have an account? <Link to="/login" className="text-primary fw-bold text-decoration-none">Login</Link>
                  </p>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default RegisterPage;
