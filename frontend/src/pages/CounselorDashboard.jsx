import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, ListGroup, Badge, ProgressBar, Table } from 'react-bootstrap';
import {
  Users,
  MessageSquare,
  TrendingUp,
  FileText,
  AlertCircle,
  ArrowRight,
  BarChart3,
  ShieldCheck,
  Calendar,
  Plus,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CounselorDashboard = () => {
  const navigate = useNavigate();
  const [recentFeedback, setRecentFeedback] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  const stats = [
    { title: 'Total Students', value: '450', icon: <Users size={24} />, gradient: 'bg-gradient-primary' },
    { title: 'Performance Index', value: '78%', icon: <BarChart3 size={24} />, gradient: 'bg-gradient-success' },
    { title: 'Reports Generated', value: '156', icon: <FileText size={24} />, gradient: 'bg-gradient-info' },
    { title: 'Active Cases', value: recentFeedback.length.toString(), icon: <AlertCircle size={24} />, gradient: 'bg-gradient-danger' },
  ];

  const performanceReports = [
    { name: 'Mathematics 101', average: 82, trend: 'up', status: 'Excellence' },
    { name: 'Physics Advanced', average: 65, trend: 'down', status: 'Review Needed' },
    { name: 'Computer Science', average: 91, trend: 'up', status: 'Outstanding' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [feedbackRes, schedulesRes] = await Promise.all([
          fetch('http://localhost:8080/api/feedback/all'),
          fetch('http://localhost:8080/api/schedules/all')
        ]);

        if (feedbackRes.ok) {
          const data = await feedbackRes.json();
          setRecentFeedback(data.sort((a, b) => b.id - a.id).slice(0, 5));
        }

        if (schedulesRes.ok) {
          const data = await schedulesRes.json();
          setSchedules(data.slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="py-4 px-3 animate-fadeIn">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <ShieldCheck className="text-primary me-2" /> Counselor Command
          </h2>
          <p className="text-muted mb-0">Student wellness monitoring, case management, and faculty deployment tracking.</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-primary" className="rounded-pill px-3 py-2 d-flex align-items-center fw-bold border-2 shadow-sm" onClick={() => navigate('/class-schedules')}>
            <Calendar size={18} className="me-2" />
            Deployment View
          </Button>
          <Button className="btn-vibrant rounded-pill px-4 py-2 d-flex align-items-center fw-bold shadow-sm" onClick={() => navigate('/feedback')}>
            <MessageSquare size={18} className="me-2" />
            Manage Cases
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <Row className="g-4 mb-5">
        {stats.map((stat, index) => (
          <Col md={6} lg={3} key={index}>
            <Card className="feature-card border-0 shadow-sm h-100">
              <Card.Body className="p-4">
                <div className={`icon-box ${stat.gradient} shadow-lg mb-3 ms-0`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <h6 className="text-muted small text-uppercase fw-bold mb-1 tracking-wider">{stat.title}</h6>
                <h2 className="fw-bold mb-0 text-dark">{stat.value}</h2>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4 mb-5">
        {/* Main Content Area */}
        <Col lg={7}>
          {/* Recent Schedules Summary */}
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Faculty Session Activity</h5>
              <Button variant="link" className="text-decoration-none small fw-bold" onClick={() => navigate('/class-schedules')}>Full Schedule</Button>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="table-responsive">
                <Table hover borderless className="align-middle mb-0 text-nowrap">
                  <thead>
                    <tr className="small text-uppercase text-muted fw-bold border-bottom">
                      <th>Faculty</th>
                      <th>Class & Subject</th>
                      <th>Timing</th>
                      <th className="text-end">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr><td colSpan="4" className="text-center py-4 text-muted small">Loading deployments...</td></tr>
                    ) : schedules.length === 0 ? (
                      <tr><td colSpan="4" className="text-center py-4 text-muted small italic">No active deployments logged.</td></tr>
                    ) : (
                      schedules.map(item => (
                        <tr key={item.id} className="border-bottom border-light">
                          <td className="py-3">
                            <div className="fw-bold text-dark small">{item.teacherName}</div>
                            <small className="text-muted x-small">{item.teacherEmail}</small>
                          </td>
                          <td className="py-3">
                            <div className="small fw-bold text-primary">{item.subject}</div>
                            <Badge bg="light" text="dark" className="border x-small rounded-pill">{item.className}</Badge>
                          </td>
                          <td className="py-3 small text-muted fw-semibold">
                            <Clock size={12} className="me-1" /> {item.timing}
                          </td>
                          <td className="py-3 text-end">
                            <CheckCircle size={16} className="text-success opacity-50" />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar Area */}
        <Col lg={5}>
          {/* Priority Feedback */}
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden mb-4">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Student Queries</h5>
              <div className="bg-danger bg-opacity-10 text-danger p-2 rounded-circle shadow-sm animate-float">
                <AlertCircle size={18} />
              </div>
            </Card.Header>
            <Card.Body className="p-4">
              <ListGroup variant="flush">
                {recentFeedback.length === 0 ? (
                  <div className="text-center py-5">
                    <div className="bg-light rounded-circle p-3 d-inline-block mb-3">
                      <ShieldCheck size={32} className="text-muted opacity-50" />
                    </div>
                    <p className="text-muted small italic">No active cases at the moment.</p>
                  </div>
                ) : (
                  recentFeedback.map((item, index) => (
                    <ListGroup.Item key={index} className="px-0 py-3 border-light d-flex justify-content-between align-items-center hover-bg-light transition-all cursor-pointer rounded-4 px-2 mb-1">
                      <div className="d-flex align-items-center">
                        <div className="p-2 bg-primary bg-opacity-10 rounded-circle me-3">
                          <MessageSquare size={18} className="text-primary" />
                        </div>
                        <div>
                          <h6 className="mb-0 fw-bold text-dark small">{item.studentName || 'Student'}</h6>
                          <small className="text-muted">{item.subject} • {item.date}</small>
                        </div>
                      </div>
                      <Badge bg={item.type === 'Query' ? 'danger' : 'primary'} className="bg-opacity-10 text-primary border-0 rounded-pill px-3 py-1 small fw-bold" style={{ color: item.type === 'Query' ? 'var(--bs-danger)' : 'var(--bs-primary)' }}>
                        {item.type}
                      </Badge>
                    </ListGroup.Item>
                  ))
                )}
              </ListGroup>
              <Button variant="outline-primary" className="w-100 mt-4 rounded-pill fw-bold border-2 d-flex align-items-center justify-content-center py-2 shadow-sm" onClick={() => navigate('/feedback')}>
                Monitor Workload <ArrowRight size={18} className="ms-2" />
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        {/* Performance Analytics */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden mb-4">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Institutional Insights</h5>
              <Badge bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3">Weekly View</Badge>
            </Card.Header>
            <Card.Body className="p-4">
              {performanceReports.map((report, index) => (
                <div key={index} className="mb-4 last-mb-0">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <div>
                      <span className="fw-bold text-dark small">{report.name}</span>
                      <small className={`ms-2 text-${report.status === 'Review Needed' ? 'danger' : 'success'} fw-bold`}>
                        • {report.status}
                      </small>
                    </div>
                    <span className="fw-bold text-primary small">{report.average}%</span>
                  </div>
                  <div className="progress rounded-pill bg-light" style={{ height: '8px' }}>
                    <div
                      className={`progress-bar ${report.average > 80 ? 'bg-gradient-success' : 'bg-gradient-primary'} rounded-pill shadow-sm`}
                      style={{ width: `${report.average}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-5 bg-dark text-white p-2">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="p-2 bg-primary bg-opacity-20 rounded-3 me-3">
                  <TrendingUp size={24} className="text-primary" />
                </div>
                <h5 className="fw-bold mb-0">Saturation Index</h5>
              </div>
              <p className="small opacity-75 mb-4">Overall student satisfaction measured via engagement and counselor interactions.</p>
              <div className="d-flex justify-content-between mb-2">
                <span className="small opacity-75 fw-bold">Wellness Score</span>
                <span className="small fw-bold text-primary">88%</span>
              </div>
              <div className="progress rounded-pill bg-white bg-opacity-10" style={{ height: '6px' }}>
                <div className="progress-bar bg-gradient-primary rounded-pill" style={{ width: '88%' }}></div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CounselorDashboard;
