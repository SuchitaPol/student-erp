import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Badge, ListGroup } from 'react-bootstrap';
import {
  Calendar,
  Clock,
  BookOpen,
  Send,
  History,
  CheckCircle,
  Users,
  ShieldCheck,
  User
} from 'lucide-react';

const ClassSchedulePage = () => {
  const role = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName');
  const userEmail = localStorage.getItem('userEmail');
  const userClass = localStorage.getItem('userClass') || 'General';

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [schedules, setSchedules] = useState([]);

  const [formData, setFormData] = useState({
    className: 'General',
    subject: '',
    timing: '',
    targetStudents: 'All Students'
  });

  const [classes, setClasses] = useState(['General', 'mathematic']);

  useEffect(() => {
    fetchSchedules();
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/classes');
      if (response.ok) {
        const data = await response.json();
        const classNames = data.map(c => c.name);
        if (!classNames.includes('General')) classNames.push('General');
        setClasses(classNames);
      }
    } catch (err) {
      console.error('Error fetching classes:', err);
    }
  };

  const fetchSchedules = async () => {
    setLoading(true);
    try {
      let url = 'http://localhost:8080/api/schedules/all';
      if (role === 'teacher') {
        url = `http://localhost:8080/api/schedules/teacher/${userEmail}`;
      }

      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setSchedules(data);
      }
    } catch (err) {
      console.error('Error fetching schedules:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });

    const payload = {
      teacherName: userName,
      teacherEmail: userEmail,
      subject: formData.subject,
      className: formData.className,
      timing: formData.timing,
      targetStudents: formData.targetStudents
    };

    try {
      const response = await fetch('http://localhost:8080/api/schedules/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Schedule submitted to Counselor successfully!' });
        setFormData({ ...formData, subject: '', timing: '', targetStudents: 'All Students' });
        fetchSchedules();
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
      } else {
        setMessage({ type: 'danger', text: 'Failed to submit schedule.' });
      }
    } catch (err) {
      setMessage({ type: 'danger', text: 'Connection error.' });
    } finally {
      setSubmitting(false);
    }
  };

  const renderTeacherView = () => (
    <Row className="g-4">
      <Col lg={5}>
        <Card className="border-0 shadow-lg rounded-5 overflow-hidden">
          <div className="bg-gradient-primary p-4 text-white">
            <h5 className="mb-0 fw-bold d-flex align-items-center">
              <Calendar size={20} className="me-2" /> Session Log
            </h5>
            <small className="opacity-75">Submit your upcoming session details to the Counselor.</small>
          </div>
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted text-uppercase">Target Class</Form.Label>
                <Form.Select
                  name="className"
                  value={formData.className}
                  onChange={handleInputChange}
                  className="rounded-4 border-light bg-light py-2 shadow-none"
                >
                  {classes.map(c => <option key={c} value={c}>{c}</option>)}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted text-uppercase">Subject / Topic</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="e.g. Quantum Mechanics Intro"
                  className="rounded-4 border-light bg-light py-2 shadow-none"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted text-uppercase">Session Timing</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="timing"
                  value={formData.timing}
                  onChange={handleInputChange}
                  placeholder="e.g. Tomorrow, 10:00 AM - 11:30 AM"
                  className="rounded-4 border-light bg-light py-2 shadow-none"
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-muted text-uppercase">Students / Batch</Form.Label>
                <Form.Control
                  type="text"
                  name="targetStudents"
                  value={formData.targetStudents}
                  onChange={handleInputChange}
                  placeholder="e.g. All Students or Section A"
                  className="rounded-4 border-light bg-light py-2 shadow-none"
                />
              </Form.Group>

              <div className="d-grid">
                <Button
                  type="submit"
                  className="btn-vibrant rounded-pill py-3 fw-bold shadow-lg d-flex align-items-center justify-content-center"
                  disabled={submitting}
                >
                  <Send className="me-2" size={18} />
                  {submitting ? 'Submitting...' : 'Submit to Counselor'}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={7}>
        <div className="d-flex align-items-center mb-4 pb-2 border-bottom border-light">
          <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
            <History className="text-primary" size={24} />
          </div>
          <h4 className="fw-bold mb-0 text-dark">My Submission History</h4>
        </div>

        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
        ) : schedules.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-5 shadow-sm">
            <Calendar size={48} className="text-muted opacity-25 mb-3" />
            <p className="text-muted fw-semibold">No logs submitted yet.</p>
          </div>
        ) : (
          schedules.map(item => (
            <Card key={item.id} className="border-0 shadow-sm rounded-4 mb-3 border-start border-5 border-info">
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 className="fw-bold text-dark mb-1">{item.subject}</h6>
                    <div className="d-flex gap-2">
                      <Badge bg="info" className="bg-opacity-10 text-info border-0 rounded-pill x-small">Class: {item.className}</Badge>
                      <Badge bg="light" text="dark" className="border x-small rounded-pill">Timing: {item.timing}</Badge>
                    </div>
                  </div>
                  <Badge bg="success" className="bg-opacity-10 text-success border-0 small rounded-pill px-3">
                    <ShieldCheck size={12} className="me-1" /> Logged
                  </Badge>
                </div>
                <div className="mt-3 d-flex align-items-center text-muted x-small fw-bold">
                  <Users size={12} className="me-1" /> TARGET: {item.targetStudents}
                </div>
              </Card.Body>
            </Card>
          ))
        )}
      </Col>
    </Row>
  );

  const renderCounselorView = () => (
    <div className="animate-fadeIn">
      <div className="d-flex align-items-center mb-5 p-4 bg-white rounded-5 shadow-sm border-start border-5 border-primary">
        <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-4">
          <BookOpen className="text-primary" size={32} />
        </div>
        <div>
          <h2 className="fw-bold mb-1 text-dark">Faculty Session Monitoring</h2>
          <p className="text-muted mb-0">Track teacher deployments across various classes and subjects.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
      ) : schedules.length === 0 ? (
        <Card className="border-0 shadow-sm rounded-5 p-5 text-center bg-white">
          <Calendar size={64} className="text-muted opacity-10 mb-4 mx-auto" />
          <h4 className="fw-bold text-dark">No Active Logs</h4>
          <p className="text-muted">Faculty haven't submitted any session logs yet.</p>
        </Card>
      ) : (
        <Row className="g-4">
          {schedules.map(item => (
            <Col lg={6} key={item.id}>
              <Card className="feature-card border-0 shadow-sm rounded-5 h-100 overflow-hidden">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div className="d-flex align-items-center">
                      <div className="bg-primary bg-opacity-10 p-3 rounded-4 me-3 text-primary">
                        <User size={24} />
                      </div>
                      <div>
                        <h5 className="fw-bold text-dark mb-0">{item.teacherName}</h5>
                        <small className="text-muted">{item.teacherEmail}</small>
                      </div>
                    </div>
                    <Badge bg="light" text="dark" className="border rounded-pill px-3 py-2 small">
                      <Clock size={14} className="me-1" /> {item.timing}
                    </Badge>
                  </div>

                  <div className="bg-light rounded-4 p-3 mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="small text-muted fw-bold">SUBJECT</span>
                      <span className="small text-primary fw-bold">{item.subject}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="small text-muted fw-bold">CLASSROOM</span>
                      <span className="small text-dark fw-bold">{item.className}</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between pt-2">
                    <div className="d-flex align-items-center text-muted small fw-bold">
                      <Users size={14} className="me-2" /> Students: {item.targetStudents}
                    </div>
                    <CheckCircle size={18} className="text-success opacity-50" />
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );

  const renderStudentView = () => (
    <div className="animate-fadeIn">
      <div className="d-flex align-items-center mb-5 p-4 bg-white rounded-5 shadow-sm border-start border-5 border-info">
        <div className="bg-info bg-opacity-10 p-3 rounded-circle me-4">
          <Clock className="text-info" size={32} />
        </div>
        <div>
          <h2 className="fw-bold mb-1 text-dark">Class Timetable</h2>
          <p className="text-muted mb-0">View scheduled sessions and faculty assignments for your batch.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
      ) : schedules.length === 0 ? (
        <Card className="border-0 shadow-sm rounded-5 p-5 text-center bg-white">
          <Calendar size={64} className="text-muted opacity-10 mb-4 mx-auto" />
          <h4 className="fw-bold text-dark">No Sessions Scheduled</h4>
          <p className="text-muted">Check back later for updates from your teachers.</p>
        </Card>
      ) : (
        <Row className="g-4">
          {schedules
            .filter(s => s.className === 'General' || s.className === userClass)
            .map(item => (
              <Col lg={6} key={item.id}>
                <Card className="feature-card border-0 shadow-sm rounded-5 h-100 overflow-hidden">
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-light p-2 rounded-3 me-3">
                          <User className="text-primary" size={20} />
                        </div>
                        <div>
                          <h6 className="fw-bold text-dark mb-0">{item.teacherName}</h6>
                          <small className="text-muted">{item.subject}</small>
                        </div>
                      </div>
                      <Badge bg="primary" className="rounded-pill px-3 py-2">{item.timing}</Badge>
                    </div>
                    <div className="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between">
                      <div className="small fw-bold text-muted text-uppercase tracking-wider">Target Group</div>
                      <div className="small fw-bold text-dark">{item.targetStudents}</div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
        </Row>
      )}
    </div>
  );

  return (
    <div className="py-4 px-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark">
            {role === 'student' ? 'My Schedule' : 'Session Management'}
          </h2>
          <p className="text-muted mb-0">
            {role === 'student'
              ? 'Stay informed about your upcoming academic sessions.'
              : 'Coordination between faculty and administrative counseling.'}
          </p>
        </div>
        <div className="d-flex align-items-center bg-white shadow-sm p-2 px-4 rounded-pill border border-primary border-opacity-10">
          <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
            <ShieldCheck size={18} className="text-primary" />
          </div>
          <span className="fw-bold text-dark small text-uppercase tracking-wider">{role} Access</span>
        </div>
      </div>

      {message.text && (
        <Alert variant={message.type} className="rounded-4 border-0 shadow-lg d-flex align-items-center mb-5 animate-fadeIn">
          <CheckCircle size={20} className="me-2" />
          <span className="fw-bold">{message.text}</span>
        </Alert>
      )}

      {role === 'teacher' && renderTeacherView()}
      {role === 'counselor' && renderCounselorView()}
      {role === 'student' && renderStudentView()}
    </div>
  );
};

export default ClassSchedulePage;
