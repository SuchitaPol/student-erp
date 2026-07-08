import React, { useState, useEffect } from 'react';
import { Row, Col, Card, ProgressBar, Badge, Button, ListGroup, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  Award,
  TrendingUp,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  User,
  Bell,
  Zap,
  HelpCircle,
  BarChart3,
  CalendarCheck,
  Megaphone
} from 'lucide-react';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('userName') || 'Student';
  const userId = localStorage.getItem('userId');
  const userClass = localStorage.getItem('userClass');

  const [isAttendanceMarked, setIsAttendanceMarked] = useState(false);
  const [attendanceLoading, setAttendanceLoading] = useState(false);
  const [attendanceMessage, setAttendanceMessage] = useState('');

  const [announcements, setAnnouncements] = useState([]);
  const [announcementsLoading, setAnnouncementsLoading] = useState(true);
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    checkAttendanceStatus();
    fetchAnnouncements();
    fetchFeedback();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/notifications/all');
      if (response.ok) {
        const data = await response.json();
        // Filter for General or Student's specific class
        const filtered = data.filter(a => !a.className || a.className === 'General' || a.className === userClass);
        setAnnouncements(filtered.slice(0, 3)); // Show top 3
      }
    } catch (err) {
      console.error('Error fetching announcements:', err);
    } finally {
      setAnnouncementsLoading(false);
    }
  };

  const fetchFeedback = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/feedback/student/${userId}`);
      if (response.ok) {
        setFeedback(await response.json());
      }
    } catch (err) {
      console.error('Error fetching feedback:', err);
    }
  };

  const checkAttendanceStatus = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/attendance/check-today/${userId}`);
      if (response.ok) {
        const marked = await response.json();
        setIsAttendanceMarked(marked);
      }
    } catch (err) {
      console.error('Attendance check error:', err);
    }
  };

  const handleMarkAttendance = async () => {
    setAttendanceLoading(true);
    setAttendanceMessage('');
    try {
      const response = await fetch('http://localhost:8080/api/attendance/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: userId,
          studentName: username,
          className: userClass,
          date: new Date().toISOString().split('T')[0],
          status: 'Present'
        })
      });

      if (response.ok) {
        setIsAttendanceMarked(true);
        setAttendanceMessage('Attendance marked successfully for today!');
        setTimeout(() => setAttendanceMessage(''), 5000);
      } else {
        const data = await response.json().catch(() => ({ error: 'Failed to mark attendance.' }));
        setAttendanceMessage(data.error || 'Failed to mark attendance.');
      }
    } catch (err) {
      console.error('Mark attendance error:', err);
      setAttendanceMessage('Connection error. Please ensure the backend is running.');
    } finally {
      setAttendanceLoading(false);
    }
  };

  const studentData = {
    name: username,
    grade: userClass || '10th Grade',
    id: `STU-${userId?.toString().padStart(3, '0')}`,
    section: 'A',
    room: 'Room 204',
    attendance: 92,
    gpa: 3.82,
    rank: 12
  };

  const progressData = [
    { subject: 'Mathematics', progress: 85, gradient: 'bg-gradient-primary' },
    { subject: 'Physics', progress: 72, gradient: 'bg-gradient-success' },
    { subject: 'Computer Science', progress: 95, gradient: 'bg-gradient-info' },
    { subject: 'History', progress: 60, gradient: 'bg-gradient-warning' },
  ];

  return (
    <div className="py-4 px-3 animate-fadeIn">
      {/* Profile Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 p-4 bg-white rounded-5 shadow-sm border-start border-5 border-primary">
        <div className="d-flex align-items-center mb-3 mb-md-0">
          <div className="icon-box bg-gradient-primary shadow-lg me-4 ms-0 animate-float" style={{ width: '80px', height: '80px', borderRadius: '24px' }}>
            <User size={40} className="text-white" />
          </div>
          <div>
            <h2 className="fw-bold mb-1 text-dark">Hi, {studentData.name}!</h2>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <Badge bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3">{studentData.grade}</Badge>
              <span className="text-muted small fw-semibold">Section {studentData.section} • {studentData.room} • ID: {studentData.id}</span>
            </div>
          </div>
        </div>
        <div className="d-flex gap-2">
          {!isAttendanceMarked ? (
            <Button
              className="btn-vibrant rounded-pill px-4 py-2 fw-bold d-flex align-items-center shadow-sm"
              onClick={handleMarkAttendance}
              disabled={attendanceLoading}
            >
              <CalendarCheck size={18} className="me-2" />
              {attendanceLoading ? 'Processing...' : 'Mark Presence'}
            </Button>
          ) : (
            <div className="bg-success bg-opacity-10 text-success border border-success border-opacity-25 rounded-pill px-4 py-2 d-flex align-items-center fw-bold">
              <CheckCircle2 size={18} className="me-2" /> Present
            </div>
          )}
          <Button variant="outline-primary" className="rounded-pill px-4 py-2 fw-bold border-2 d-flex align-items-center" onClick={() => navigate('/feedback')}>
            <HelpCircle size={18} className="me-2" /> Support
          </Button>
        </div>
      </div>

      {attendanceMessage && (
        <Alert variant={attendanceMessage.includes('successfully') ? 'success' : 'danger'} className="rounded-4 border-0 shadow-lg mb-4 animate-fadeIn">
          <div className="d-flex align-items-center">
            {attendanceMessage.includes('successfully') ? <CheckCircle2 size={20} className="me-2" /> : <HelpCircle size={20} className="me-2" />}
            {attendanceMessage}
          </div>
        </Alert>
      )}

      <Row className="g-4 mb-5">
        {/* Stats */}
        <Col sm={6} lg={3}>
          <Card className="feature-card border-0 shadow-sm h-100 overflow-hidden">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="icon-box bg-gradient-success shadow-sm ms-0" style={{ width: '48px', height: '48px', borderRadius: '12px' }}>
                  <Calendar size={20} className="text-white" />
                </div>
                <Badge bg="success" className="bg-opacity-10 text-success border-0 rounded-pill px-2 py-1">On Track</Badge>
              </div>
              <h6 className="text-muted small text-uppercase fw-bold mb-1 tracking-wider">Attendance</h6>
              <h2 className="fw-bold mb-1 text-dark">{studentData.attendance}%</h2>
              <ProgressBar now={studentData.attendance} variant="success" style={{ height: '6px' }} className="rounded-pill mt-3 bg-light" />
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="feature-card border-0 shadow-sm h-100 bg-gradient-primary text-white">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="icon-box glass-morphism ms-0" style={{ width: '48px', height: '48px', borderRadius: '12px' }}>
                  <Award size={20} className="text-white" />
                </div>
                <Zap size={18} className="text-warning animate-float" />
              </div>
              <h6 className="opacity-75 small text-uppercase fw-bold mb-1 tracking-wider">Academic GPA</h6>
              <h2 className="fw-bold mb-0 text-white">{studentData.gpa}</h2>
              <div className="mt-3 small px-2 py-1 bg-white bg-opacity-20 rounded-pill d-inline-block">
                Top 5% of Class
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="border-0 shadow-sm rounded-5 h-100 overflow-hidden">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark d-flex align-items-center">
                <Bell size={18} className="me-2 text-primary" /> Notice Board
              </h5>
              <Badge bg="light" text="dark" className="border rounded-pill cursor-pointer" onClick={() => navigate('/announcements')}>View All</Badge>
            </Card.Header>
            <Card.Body className="p-3">
              <ListGroup variant="flush">
                {announcementsLoading ? (
                  <div className="text-center py-4"><div className="spinner-border spinner-border-sm text-primary" role="status"></div></div>
                ) : announcements.length === 0 ? (
                  <div className="text-center py-4 text-muted small italic">No active notices found.</div>
                ) : (
                  announcements.map(n => (
                    <ListGroup.Item key={n.id} className="border-light px-3 py-3 d-flex justify-content-between align-items-center hover-bg-light transition-all cursor-pointer rounded-4 mb-1" onClick={() => navigate('/announcements')}>
                      <div className="d-flex align-items-center">
                        <div className={`me-3 p-2 rounded-3 ${n.type === 'Urgent' ? 'bg-danger bg-opacity-10' : 'bg-light'}`}>
                          {n.type === 'Event' ? <Calendar size={16} className="text-info" /> : <Megaphone size={16} className={n.type === 'Urgent' ? 'text-danger' : 'text-primary'} />}
                        </div>
                        <div>
                          <div className="fw-bold text-dark small">{n.title}</div>
                          <small className="text-muted text-truncate d-block" style={{ maxWidth: '200px' }}>{n.message}</small>
                        </div>
                      </div>
                      <small className="text-muted opacity-75 fw-semibold">{n.date}</small>
                    </ListGroup.Item>
                  ))
                )}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 mb-5">
        {/* Progress */}
        <Col lg={7}>
          <Card className="border-0 shadow-sm rounded-5 h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Subject Proficiency</h5>
              <Button variant="link" className="text-decoration-none p-0 small fw-bold" onClick={() => navigate('/progress')}>Analytics</Button>
            </Card.Header>
            <Card.Body className="p-4">
              {progressData.map((item, index) => (
                <div key={index} className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-bold text-dark small">{item.subject}</span>
                    <span className="text-primary small fw-bold">{item.progress}%</span>
                  </div>
                  <div className="progress rounded-pill bg-light" style={{ height: '8px' }}>
                    <div className={`progress-bar ${item.gradient} rounded-pill shadow-sm`} style={{ width: `${item.progress}%` }}></div>
                  </div>
                </div>
              ))}
              <div className="mt-4 p-3 bg-gradient-info bg-opacity-10 rounded-4 d-flex align-items-center border border-info border-opacity-10" style={{ background: 'rgba(6, 182, 212, 0.05)' }}>
                <TrendingUp size={20} className="text-info me-3" />
                <p className="small text-dark mb-0">Your monthly performance has improved by <strong className="text-info">5.4%</strong>.</p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Feedback */}
        <Col lg={5}>
          <Card className="border-0 shadow-sm rounded-5 h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Recent Feedback</h5>
              <Button variant="link" className="text-decoration-none p-0 small fw-bold" onClick={() => navigate('/feedback')}>View All</Button>
            </Card.Header>
            <Card.Body className="p-4">
              {feedback.length === 0 ? (
                <div className="text-center py-5 text-muted small italic">No feedback received yet.</div>
              ) : (
                feedback.slice(0, 2).map((fb, index) => (
                  <div key={index} className={`mb-4 pb-4 ${index !== feedback.length - 1 ? 'border-bottom border-light' : ''}`}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-gradient-primary rounded-circle me-2" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: 'white' }}>
                          {fb.teacherName?.split(' ').map(n => n[0]).join('') || 'F'}
                        </div>
                        <h6 className="fw-bold text-dark mb-0 small">{fb.teacherName || 'Faculty'}</h6>
                      </div>
                      <small className="text-muted" style={{ fontSize: '11px' }}>{fb.date}</small>
                    </div>
                    <Badge bg="primary" className="bg-opacity-10 text-primary border-0 rounded-pill mb-2 px-3 py-1 small fw-semibold">{fb.subject}</Badge>
                    <p className="text-muted mb-0 small italic" style={{ lineHeight: '1.6' }}>"{fb.message}"</p>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Links */}
      <Row className="g-4">
        {[
          { title: 'Attendance Logs', desc: 'Check daily history', icon: <Calendar size={24} />, color: 'success', path: '/attendance' },
          { title: 'Growth Charts', desc: 'Monitor your progress', icon: <TrendingUp size={24} />, color: 'info', path: '/progress' },
          { title: 'Counselor Chat', desc: 'Get expert guidance', icon: <MessageSquare size={24} />, color: 'primary', path: '/feedback' }
        ].map((item, idx) => (
          <Col md={4} key={idx}>
            <Card
              className="border-0 shadow-sm rounded-4 cursor-pointer hover-bg-light transition-all h-100"
              onClick={() => navigate(item.path)}
            >
              <Card.Body className="p-3 d-flex align-items-center">
                <div className={`p-3 bg-${item.color} bg-opacity-10 text-${item.color} rounded-4 me-3`}>
                  {item.icon}
                </div>
                <div className="flex-grow-1">
                  <h6 className="fw-bold text-dark mb-0">{item.title}</h6>
                  <p className="small text-muted mb-0">{item.desc}</p>
                </div>
                <ArrowRight size={18} className="text-muted opacity-50" />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default StudentDashboard;
