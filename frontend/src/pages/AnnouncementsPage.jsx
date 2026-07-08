import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Badge, ListGroup } from 'react-bootstrap';
import {
  Bell,
  Send,
  Plus,
  History,
  Calendar,
  User,
  Megaphone,
  Trash2,
  CheckCircle
} from 'lucide-react';

const AnnouncementsPage = () => {
  const [role] = useState(localStorage.getItem('userRole') || 'student');
  const [userId] = useState(localStorage.getItem('userId'));
  const [userClass] = useState(localStorage.getItem('userClass'));

  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Form state for teachers
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'Academic',
    targetClass: userClass || 'General'
  });

  const [classes, setClasses] = useState(['General', 'mathematic']);

  useEffect(() => {
    fetchAnnouncements();
    if (role === 'teacher' || role === 'admin') {
      fetchClasses();
    }
  }, [role, userClass]);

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

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/notifications/all');
      if (response.ok) {
        const data = await response.json();
        setAnnouncements(data);
      }
    } catch (err) {
      console.error('Error fetching announcements:', err);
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

    const notificationData = {
      title: formData.title,
      message: formData.message,
      type: formData.type,
      className: formData.targetClass,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      console.log('Sending notification:', notificationData);
      const response = await fetch('http://localhost:8080/api/notifications/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notificationData)
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Announcement published successfully!' });
        setFormData({ ...formData, title: '', message: '' });
        fetchAnnouncements();
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
      } else {
        const errData = await response.json().catch(() => ({}));
        console.error('Server error response:', errData);
        setMessage({ type: 'danger', text: `Failed: ${errData.error || 'Server error'}. Run Repair Schema in Admin.` });
      }
    } catch (err) {
      console.error('Network/Connection error:', err);
      setMessage({ type: 'danger', text: 'Connection error. Check if backend is running on localhost:8080' });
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
              <Megaphone size={20} className="me-2" /> Publish Notice
            </h5>
            <small className="opacity-75">Send important updates to students.</small>
          </div>
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted text-uppercase">Notice Title</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Final Exam Schedule"
                  className="rounded-4 border-light bg-light py-2 shadow-none"
                />
              </Form.Group>

              <Row className="g-3 mb-3">
                <Col md={6}>
                  <Form.Label className="small fw-bold text-muted text-uppercase">Category</Form.Label>
                  <Form.Select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="rounded-4 border-light bg-light py-2 shadow-none"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Event">Event</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Urgent">Urgent</option>
                  </Form.Select>
                </Col>
                <Col md={6}>
                  <Form.Label className="small fw-bold text-muted text-uppercase">Target Class</Form.Label>
                  <Form.Select
                    name="targetClass"
                    value={formData.targetClass}
                    onChange={handleInputChange}
                    className="rounded-4 border-light bg-light py-2 shadow-none"
                  >
                    {classes.map(c => <option key={c} value={c}>{c}</option>)}
                  </Form.Select>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-muted text-uppercase">Detailed Description</Form.Label>
                <Form.Control
                  required
                  as="textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Write your announcement here..."
                  className="rounded-4 border-light bg-light p-3 shadow-none"
                />
              </Form.Group>

              <div className="d-grid">
                <Button
                  type="submit"
                  className="btn-vibrant rounded-pill py-3 fw-bold shadow-lg d-flex align-items-center justify-content-center"
                  disabled={submitting}
                >
                  <Send className="me-2" size={18} />
                  {submitting ? 'Broadcasting...' : 'Publish Announcement'}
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
          <h4 className="fw-bold mb-0 text-dark">Recent Broadcasts</h4>
        </div>

        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-5 shadow-sm">
            <Bell size={48} className="text-muted opacity-25 mb-3" />
            <p className="text-muted fw-semibold">No announcements published yet.</p>
          </div>
        ) : (
          announcements.map(notice => (
            <Card key={notice.id} className="border-0 shadow-sm rounded-4 mb-3 border-start border-5 border-primary">
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 className="fw-bold text-dark mb-1">{notice.title}</h6>
                    <div className="d-flex gap-2">
                      <Badge bg="primary" className="bg-opacity-10 text-primary border-0 rounded-pill x-small">{notice.type}</Badge>
                      <Badge bg="light" text="dark" className="border x-small rounded-pill">Target: {notice.className}</Badge>
                    </div>
                  </div>
                  <small className="text-muted fw-semibold">{notice.date}</small>
                </div>
                <p className="small text-muted mb-0">{notice.message}</p>
              </Card.Body>
            </Card>
          ))
        )}
      </Col>
    </Row>
  );

  const renderStudentView = () => (
    <div className="animate-fadeIn">
      <div className="d-flex align-items-center mb-5 p-4 bg-white rounded-5 shadow-sm border-start border-5 border-primary">
        <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-4">
          <Bell className="text-primary" size={32} />
        </div>
        <div>
          <h2 className="fw-bold mb-1 text-dark">Official Notices</h2>
          <p className="text-muted mb-0">Stay updated with the latest institutional announcements and academic alerts.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
      ) : announcements.filter(a =>
        !a.className ||
        a.className.toLowerCase() === 'general' ||
        (userClass && a.className.toLowerCase() === userClass.toLowerCase())
      ).length === 0 ? (
        <Card className="border-0 shadow-sm rounded-5 p-5 text-center bg-white">
          <Megaphone size={64} className="text-muted opacity-10 mb-4 mx-auto" />
          <h4 className="fw-bold text-dark">All Caught Up!</h4>
          <p className="text-muted mx-auto" style={{ maxWidth: '400px' }}>
            There are no new announcements for your class at this time. Check back later for updates.
          </p>
        </Card>
      ) : (
        <Row className="g-4">
          {announcements
            .filter(a =>
              !a.className ||
              a.className.toLowerCase() === 'general' ||
              (userClass && a.className.toLowerCase() === userClass.toLowerCase())
            )
            .map(notice => (
              <Col lg={6} key={notice.id}>
                <Card className="feature-card border-0 shadow-sm rounded-5 h-100 overflow-hidden">
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div className="d-flex align-items-center">
                        <div className={`p-2 rounded-3 me-3 ${notice.type === 'Urgent' ? 'bg-danger bg-opacity-10 text-danger' :
                            notice.type === 'Event' ? 'bg-info bg-opacity-10 text-info' :
                              'bg-primary bg-opacity-10 text-primary'
                          }`}>
                          {notice.type === 'Event' ? <Calendar size={20} /> : <Megaphone size={20} />}
                        </div>
                        <div>
                          <Badge bg={notice.type === 'Urgent' ? 'danger' : 'primary'} className="rounded-pill px-3 mb-1">{notice.type}</Badge>
                          <h6 className="fw-bold text-dark mb-0">{notice.title}</h6>
                        </div>
                      </div>
                      <Badge bg="light" text="dark" className="border rounded-pill px-3 py-2 small">{notice.date}</Badge>
                    </div>
                    <p className="text-muted mb-0" style={{ lineHeight: '1.6' }}>{notice.message}</p>
                    <div className="mt-4 pt-3 border-top border-light d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <div className="bg-light rounded-circle p-1 me-2"><User size={12} className="text-muted" /></div>
                        <small className="text-muted fw-semibold">Faculty Administration</small>
                      </div>
                      <CheckCircle size={16} className="text-success opacity-50" />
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
          <h2 className="fw-bold mb-1 text-dark">Institutional Announcements</h2>
          <p className="text-muted mb-0">Unified communication channel for notices and alerts.</p>
        </div>
        <div className="d-flex align-items-center bg-white shadow-sm p-2 px-4 rounded-pill border border-primary border-opacity-10">
          <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
            <Bell size={18} className="text-primary" />
          </div>
          <span className="fw-bold text-dark small text-uppercase tracking-wider">{role} Channel</span>
        </div>
      </div>

      {message.text && (
        <Alert variant={message.type} className="rounded-4 border-0 shadow-lg d-flex align-items-center mb-5 animate-fadeIn">
          <CheckCircle size={20} className="me-2 text-success" />
          <span className="fw-bold">{message.text}</span>
        </Alert>
      )}

      {(role === 'teacher' || role === 'admin') ? renderTeacherView() : renderStudentView()}
    </div>
  );
};

export default AnnouncementsPage;
