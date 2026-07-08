import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Badge } from 'react-bootstrap';
import {
  MessageSquare,
  Send,
  CheckCircle,
  ShieldAlert,
  History,
  User,
  ArrowRight
} from 'lucide-react';

const FeedbackPage = () => {
  const [role] = useState(localStorage.getItem('userRole') || 'student');
  const [userId] = useState(localStorage.getItem('userId'));
  const [userName] = useState(localStorage.getItem('userName'));

  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [teachers, setTeachers] = useState([]);

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const currentRole = role.toLowerCase();
      let url = 'http://localhost:8080/api/feedback/all';

      if (currentRole === 'student' && userId) {
        url = `http://localhost:8080/api/feedback/student/${userId}`;
      } else if (currentRole === 'teacher' && userName) {
        url = `http://localhost:8080/api/feedback/teacher/${encodeURIComponent(userName)}`;
      }

      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setFeedbackList(data);
      } else {
        setFeedbackList([]);
      }
    } catch (err) {
      console.error('Error fetching feedback:', err);
      setFeedbackList([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/teachers');
      if (response.ok) {
        setTeachers(await response.json());
      }
    } catch (err) {
      console.error('Error fetching teachers:', err);
    }
  };

  useEffect(() => {
    fetchFeedback();
    if (role.toLowerCase() === 'student') {
      fetchTeachers();
    }
  }, [role, userId, userName]);

  // Form state for students
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    type: 'Feedback',
    teacherName: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event) => {
    const form = event.currentTarget;
    event.preventDefault();
    setError('');

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    const feedbackData = {
      studentId: userId,
      studentName: userName,
      teacherName: formData.teacherName,
      subject: formData.subject,
      message: formData.message,
      type: formData.type,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      const response = await fetch('http://localhost:8080/api/feedback/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ subject: '', message: '', type: 'Feedback', teacherName: '' });
        setValidated(false);
        fetchFeedback();
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError('Failed to submit feedback. Please try again.');
      }
    } catch (err) {
      setError('Connection error. Please ensure the backend is running.');
    }
  };

  const renderTeacherView = () => (
    <div className="animate-fadeIn">
      <div className="d-flex align-items-center mb-4 pb-2 border-bottom border-light">
        <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
          <ShieldAlert className="text-primary" size={24} />
        </div>
        <div>
          <h4 className="fw-bold mb-0 text-dark">Student Insights (Anonymous)</h4>
          <small className="text-muted">Student identities are hidden to encourage honest communication.</small>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Retrieving insights...</p>
        </div>
      ) : feedbackList.length === 0 ? (
        <Card className="border-0 shadow-sm rounded-5 p-5 text-center bg-light">
          <div className="icon-box glass-morphism mb-3">
            <MessageSquare size={48} className="opacity-25 text-primary" />
          </div>
          <p className="text-muted mb-0 fw-semibold">Your feedback inbox is currently empty.</p>
        </Card>
      ) : (
        <Row className="g-4">
          {feedbackList.map(fb => (
            <Col md={6} key={fb.id}>
              <Card className="feature-card border-0 shadow-sm rounded-4 h-100 border-start border-5 border-primary">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h6 className="fw-bold text-dark mb-1">{fb.subject}</h6>
                      <Badge bg="primary" className="bg-opacity-10 text-primary border-0 rounded-pill x-small">Secret Submission</Badge>
                    </div>
                    <Badge bg="light" text="dark" className="border small rounded-pill px-3">{fb.date}</Badge>
                  </div>
                  <p className="small text-muted mb-0 italic" style={{ lineHeight: '1.7' }}>
                    "{fb.message}"
                  </p>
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
      <Row className="g-5">
        <Col lg={7}>
          <div className="d-flex align-items-center mb-4 pb-2 border-bottom border-light">
            <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
              <History className="text-primary" size={24} />
            </div>
            <h4 className="fw-bold mb-0 text-dark">My Communication History</h4>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="mt-3 text-muted">Loading your history...</p>
            </div>
          ) : feedbackList.length === 0 ? (
            <div className="text-center py-5 bg-light rounded-5 border border-dashed">
              <MessageSquare size={40} className="text-muted opacity-25 mb-3" />
              <p className="text-muted small fw-semibold">No submissions found yet.</p>
            </div>
          ) : (
            feedbackList.map(fb => (
              <Card key={fb.id} className="border-0 shadow-sm rounded-4 mb-4 border-start border-5 border-info overflow-hidden">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h6 className="fw-bold text-dark mb-1">{fb.subject}</h6>
                      <div className="d-flex gap-2 align-items-center mt-1">
                        <Badge bg={fb.type === 'Query' ? 'danger' : 'success'} className="rounded-pill px-3">{fb.type}</Badge>
                        <span className="text-muted small fw-semibold">Recipient: {fb.teacherName || 'General Faculty'}</span>
                      </div>
                    </div>
                    <Badge bg="light" text="dark" className="border x-small rounded-pill px-2">{fb.date}</Badge>
                  </div>
                  <p className="small text-muted mb-0 italic">"{fb.message}"</p>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>

        <Col lg={5}>
          <h4 className="fw-bold mb-4 text-dark">Compose New Query</h4>
          <Card className="border-0 shadow-lg rounded-5 overflow-hidden">
            <div className="bg-gradient-primary p-4 text-white">
              <h6 className="mb-0 fw-bold d-flex align-items-center">
                <Send size={18} className="me-2" /> Share your thoughts
              </h6>
              <small className="opacity-75">Your identity is hidden from faculty.</small>
            </div>
            <Card.Body className="p-4">
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Target Recipient</Form.Label>
                  <Form.Select
                    name="teacherName"
                    value={formData.teacherName}
                    onChange={handleInputChange}
                    required
                    className="rounded-4 border-light bg-light py-2 shadow-none"
                  >
                    <option value="">Select a Faculty Member</option>
                    {teachers.map(t => (
                      <option key={t.id} value={t.name}>{t.name} ({t.subject || 'General'})</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Submission Type</Form.Label>
                    <Form.Select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="rounded-4 border-light bg-light py-2 shadow-none"
                    >
                      <option value="Feedback">💡 General Feedback</option>
                      <option value="Query">❓ Urgent Query</option>
                    </Form.Select>
                  </Col>
                  <Col md={6}>
                    <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Short Subject</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Lab Session"
                      className="rounded-4 border-light bg-light py-2 shadow-none"
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Message Details</Form.Label>
                  <Form.Control
                    required
                    as="textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Provide as much detail as possible..."
                    className="rounded-4 border-light bg-light p-3 shadow-none"
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" className="btn-vibrant rounded-pill py-3 fw-bold shadow-lg d-flex align-items-center justify-content-center">
                    <Send className="me-2" size={18} /> Send Secretly
                  </Button>
                  <div className="bg-light rounded-4 p-2 mt-3 text-center border">
                    <small className="text-muted x-small">
                      <ShieldAlert size={12} className="me-1 text-primary" />
                      Your name will be hidden from the recipient.
                    </small>
                  </div>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const renderCounselorView = () => (
    <div className="animate-fadeIn">
      <div className="d-flex align-items-center mb-4 pb-2 border-bottom border-light">
        <div className="bg-danger bg-opacity-10 p-2 rounded-3 me-3">
          <ShieldAlert className="text-danger" size={24} />
        </div>
        <h4 className="fw-bold mb-0 text-dark">Global Monitoring Dashboard</h4>
      </div>

      <Card className="border-0 shadow-sm rounded-5 overflow-hidden">
        <Card.Body className="p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="bg-light border-bottom">
                <tr>
                  <th className="p-4 text-uppercase small fw-bold text-muted border-0">Student Profile</th>
                  <th className="p-4 text-uppercase small fw-bold text-muted border-0">Classification</th>
                  <th className="p-4 text-uppercase small fw-bold text-muted border-0">Topic</th>
                  <th className="p-4 text-uppercase small fw-bold text-muted border-0">Timestamp</th>
                  <th className="p-4 text-center text-uppercase small fw-bold text-muted border-0">Review</th>
                </tr>
              </thead>
              <tbody>
                {feedbackList.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center p-5 text-muted italic">System logs indicate zero pending communications.</td>
                  </tr>
                ) : (
                  feedbackList.map(fb => (
                    <tr key={fb.id} className="border-bottom border-light">
                      <td className="p-4 border-0">
                        <div className="d-flex align-items-center">
                          <div className="bg-light p-2 rounded-circle me-3">
                            <User size={18} className="text-primary" />
                          </div>
                          <span className="fw-bold text-dark">{fb.studentName || `ID: ${fb.studentId}`}</span>
                        </div>
                      </td>
                      <td className="p-4 border-0">
                        <Badge bg={fb.type === 'Query' ? 'danger' : 'primary'} className="rounded-pill px-3 py-2 fw-bold bg-opacity-10" style={{ color: fb.type === 'Query' ? 'var(--bs-danger)' : 'var(--bs-primary)' }}>
                          {fb.type}
                        </Badge>
                      </td>
                      <td className="p-4 border-0">
                        <div className="fw-semibold text-dark mb-1 small">{fb.subject}</div>
                        <div className="text-muted x-small text-truncate" style={{ maxWidth: '200px' }}>{fb.message}</div>
                      </td>
                      <td className="p-4 border-0 text-muted small fw-semibold">{fb.date}</td>
                      <td className="p-4 border-0 text-center">
                        <Button variant="light" size="sm" className="rounded-pill px-4 border shadow-xs fw-bold">Open Case</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );

  return (
    <div className="py-4 px-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Communication Network</h2>
          <p className="text-muted mb-0">Bridging gaps through structured institutional feedback.</p>
        </div>
        <div className="d-flex align-items-center bg-white shadow-sm p-2 px-4 rounded-pill border border-primary border-opacity-10">
          <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
            <MessageSquare size={18} className="text-primary" />
          </div>
          <span className="fw-bold text-dark small text-uppercase tracking-wider">{role} Module</span>
        </div>
      </div>

      {submitted && (
        <Alert variant="success" className="border-0 shadow-lg rounded-5 p-4 mb-5 d-flex align-items-center animate-fadeIn bg-gradient-success text-white">
          <div className="bg-white bg-opacity-20 p-3 rounded-circle me-4">
            <CheckCircle size={32} />
          </div>
          <div>
            <h5 className="fw-bold mb-1">Transmission Successful!</h5>
            <p className="mb-0 opacity-90">Your message has been securely delivered to the designated faculty member.</p>
          </div>
        </Alert>
      )}

      {error && <Alert variant="danger" className="border-0 shadow-lg rounded-4 mb-5 animate-fadeIn">{error}</Alert>}

      {role === 'teacher' && renderTeacherView()}
      {(role === 'student') && renderStudentView()}
      {(role === 'counselor' || role === 'admin') && renderCounselorView()}
    </div>
  );
};

export default FeedbackPage;
