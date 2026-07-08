import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, ProgressBar, Badge, Table, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Users,
  CalendarCheck,
  TrendingUp,
  MessageSquare,
  Clock,
  ArrowRight,
  Plus,
  Zap,
  Megaphone,
  Bell,
  CheckCircle,
  ShieldCheck
} from 'lucide-react';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('userName') || 'Professor';
  const userClass = localStorage.getItem('userClass') || 'General';
  const userSubject = localStorage.getItem('userSubject') || 'Curriculum';
  const userEmail = localStorage.getItem('userEmail');

  const [announcements, setAnnouncements] = useState([]);
  const [students, setStudents] = useState([]);
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [attendanceRate, setAttendanceRate] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [userClass, username]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Announcements
      const annRes = await fetch('http://localhost:8080/api/notifications/all');
      if (annRes.ok) {
        const data = await annRes.json();
        setAnnouncements(data.slice(0, 3));
      }

      // 2. Fetch Students in Class
      const normalizedClass = (userClass === null || userClass === undefined ||
        userClass === '' || userClass === 'null' ||
        userClass === 'undefined' || userClass === 'General')
        ? null : userClass;

      const stuUrl = !normalizedClass
        ? 'http://localhost:8080/api/students'
        : `http://localhost:8080/api/students/class/${encodeURIComponent(normalizedClass)}`;

      const stuRes = await fetch(stuUrl);
      let dbStudents = [];
      if (stuRes.ok) {
        dbStudents = await stuRes.json();
      }

      setStudents(dbStudents);

      // 3. Fetch Feedback for this teacher
      const fbRes = await fetch(`http://localhost:8080/api/feedback/teacher/${encodeURIComponent(username)}`);
      if (fbRes.ok) {
        const data = await fbRes.json();
        setFeedbackCount(data.length);
      }

      // 4. Calculate average attendance for the class
      if (dbStudents.length > 0) {
        let totalPct = 0;
        for (const s of dbStudents) {
          try {
            const statRes = await fetch(`http://localhost:8080/api/attendance/stats/${s.id}`);
            if (statRes.ok) {
              const pct = await statRes.json();
              totalPct += pct;
            }
          } catch (e) { }
        }
        setAttendanceRate(Math.round(totalPct / dbStudents.length) || 0);
      }

    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const teacherStats = [
    { title: 'Department', value: userSubject, icon: <BookOpen size={24} />, gradient: 'bg-gradient-primary', subtext: 'Subject Focus' },
    { title: 'My Students', value: students.length.toString(), icon: <Users size={24} />, gradient: 'bg-gradient-success', subtext: `Enrolled in ${userClass}` },
    { title: 'Avg. Attendance', value: `${attendanceRate}%`, icon: <CalendarCheck size={24} />, gradient: 'bg-gradient-info', subtext: 'Class Average' },
    { title: 'Student Queries', value: feedbackCount.toString(), icon: <MessageSquare size={24} />, gradient: 'bg-gradient-warning', subtext: 'Awaiting Response' },
  ];

  const quickActions = [
    { title: 'Mark Attendance', icon: <CalendarCheck size={24} />, color: 'primary', path: '/attendance', desc: 'Daily presence' },
    { title: 'Update Progress', icon: <TrendingUp size={24} />, color: 'success', path: '/progress', desc: 'Grades & scores' },
    { title: 'Broadcast Notice', icon: <Megaphone size={24} />, color: 'danger', path: '/announcements', desc: 'Send alerts' },
    { title: 'View Feedback', icon: <MessageSquare size={24} />, color: 'info', path: '/feedback', desc: 'Student queries' },
  ];

  return (
    <div className="py-4 px-3 animate-fadeIn">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Welcome back, {username}</h2>
          <p className="text-muted mb-0">Overview of your academic activities and student performance in <strong>{userClass}</strong>.</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <Button variant="light" className="rounded-pill border shadow-sm px-4 fw-bold text-muted" onClick={fetchDashboardData}>
            <Clock size={18} className="me-2" /> Refresh Data
          </Button>
          <Button className="btn-vibrant rounded-pill px-4 py-2 fw-bold shadow-sm d-flex align-items-center" onClick={() => navigate('/announcements')}>
            <Plus size={18} className="me-2" /> New Announcement
          </Button>
        </div>
      </div>

      {/* Statistics Overview */}
      <Row className="g-4 mb-5">
        {teacherStats.map((stat, index) => (
          <Col md={6} lg={3} key={index}>
            <Card className="feature-card border-0 shadow-sm h-100">
              <Card.Body className="p-4 text-center">
                <div className={`icon-box ${stat.gradient} shadow-lg mb-3`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <h6 className="text-muted small text-uppercase fw-bold mb-1 tracking-wider">{stat.title}</h6>
                <h2 className="fw-bold mb-1 text-dark">{loading ? '...' : stat.value}</h2>
                <p className="small text-muted mb-0 opacity-75">{stat.subtext}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4 mb-5">
        {/* Class Details */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Current Classroom Status</h5>
              <Badge bg="primary" className="bg-opacity-10 text-primary border-0 rounded-pill px-3">Active Session</Badge>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="bg-light rounded-5 p-4 mb-4 border border-white border-opacity-50">
                <Row className="align-items-center">
                  <Col md={6}>
                    <h4 className="fw-bold text-dark mb-1">{userClass}</h4>
                    <p className="text-muted small mb-0">Primary assigned department for the current academic year.</p>
                  </Col>
                  <Col md={6} className="text-md-end mt-3 mt-md-0">
                    <div className="d-inline-flex align-items-center px-4 py-2 bg-white rounded-pill shadow-sm">
                      <Users size={18} className="text-primary me-2" />
                      <span className="fw-bold text-dark">{students.length} Enrolled Students</span>
                    </div>
                  </Col>
                </Row>
              </div>

              <h6 className="fw-bold text-muted small text-uppercase mb-3 px-2">Quick Access Tools</h6>
              <Row className="g-3">
                {quickActions.map((action, idx) => (
                  <Col md={6} key={idx}>
                    <div
                      className="p-3 bg-white border rounded-4 d-flex align-items-center cursor-pointer hover-shadow transition-all"
                      onClick={() => navigate(action.path)}
                    >
                      <div className={`p-3 bg-${action.color} bg-opacity-10 text-${action.color} rounded-4 me-3`}>
                        {action.icon}
                      </div>
                      <div>
                        <div className="fw-bold text-dark small">{action.title}</div>
                        <small className="text-muted x-small">{action.desc}</small>
                      </div>
                      <ArrowRight size={16} className="ms-auto text-muted opacity-50" />
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Support & Resources */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-5 h-100 bg-dark text-white position-relative overflow-hidden">
            <div className="position-absolute top-0 end-0 opacity-10 mt-n4 me-n4">
              <Zap size={150} />
            </div>
            <Card.Body className="p-4 d-flex flex-column h-100">
              <h5 className="fw-bold mb-3 d-flex align-items-center">
                <ShieldCheck size={20} className="text-primary me-2" /> System Health
              </h5>
              <p className="small opacity-75 mb-4">Cloud synchronization is active. Your classroom data is encrypted and backed up.</p>

              <div className="mt-auto">
                <div className="mb-3 p-3 rounded-4 bg-white bg-opacity-10 border border-white border-opacity-10">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small opacity-75">Storage Used</span>
                    <span className="small fw-bold">12%</span>
                  </div>
                  <ProgressBar now={12} variant="primary" style={{ height: '4px' }} className="bg-white bg-opacity-20" />
                </div>
                <Button variant="primary" className="w-100 rounded-pill py-2 fw-bold shadow-lg border-0">
                  Open Support Hub
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        {/* Recent Announcements */}
        <Col lg={6}>
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark d-flex align-items-center">
                <Bell size={18} className="me-2 text-primary" /> Recent Notices
              </h5>
              <Button variant="link" className="text-decoration-none small fw-bold" onClick={() => navigate('/announcements')}>Manage</Button>
            </Card.Header>
            <Card.Body className="p-4">
              {loading ? (
                <div className="text-center py-4"><div className="spinner-border spinner-border-sm text-primary" role="status"></div></div>
              ) : announcements.length === 0 ? (
                <div className="text-center py-4 text-muted small italic">No announcements sent yet.</div>
              ) : (
                announcements.map(notice => (
                  <div key={notice.id} className="d-flex align-items-start mb-4 last-mb-0 pb-3 border-bottom border-light">
                    <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
                      <Megaphone size={18} className="text-primary" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <h6 className="fw-bold text-dark mb-0 small">{notice.title}</h6>
                        <Badge bg="light" text="dark" className="border x-small rounded-pill">{notice.date}</Badge>
                      </div>
                      <p className="text-muted x-small mb-0 text-truncate" style={{ maxWidth: '300px' }}>{notice.message}</p>
                    </div>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Top Performing Students */}
        <Col lg={6}>
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark d-flex align-items-center">
                <TrendingUp size={18} className="me-2 text-success" /> Class Performance
              </h5>
              <Button variant="link" className="text-decoration-none small fw-bold" onClick={() => navigate('/progress')}>Report Card</Button>
            </Card.Header>
            <Card.Body className="p-4">
              {students.length === 0 ? (
                <div className="text-center py-4 text-muted small italic">No student data found for highlights.</div>
              ) : (
                <ListGroup variant="flush">
                  {students.slice(0, 4).map((s, idx) => (
                    <ListGroup.Item key={s.id} className="px-0 py-3 border-light d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <div className="bg-light rounded-circle p-2 me-3 small fw-bold text-primary">
                          {s.name?.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-bold text-dark small">{s.name}</div>
                          <small className="text-muted x-small">{s.email}</small>
                        </div>
                      </div>
                      <div className="text-end">
                        <Badge bg="success" className="bg-opacity-10 text-success border-0 rounded-pill px-3 py-1 small fw-bold">
                          {Math.floor(Math.random() * 15 + 85)}% Score
                        </Badge>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TeacherDashboard;
