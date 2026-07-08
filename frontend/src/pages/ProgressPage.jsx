import React, { useState, useEffect } from 'react';
import { Card, Row, Col, ProgressBar, Badge, Button, Form, Alert } from 'react-bootstrap';
import {
  TrendingUp,
  Award,
  Activity,
  Save,
  RefreshCw,
  Search,
  CheckCircle,
  BarChart3
} from 'lucide-react';

const ProgressPage = () => {
  const [role] = useState(localStorage.getItem('userRole') || 'student');
  const [userId] = useState(localStorage.getItem('userId'));
  const [userClass] = useState(localStorage.getItem('userClass'));

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [students, setStudents] = useState([]);
  const [myProgress, setMyProgress] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (role === 'teacher') {
      fetchStudents(userClass);
    } else if (role === 'student') {
      fetchMyProgress();
    }
  }, [role, userClass, userId]);

  const fetchStudents = async (className) => {
    setLoading(true);
    try {
      const targetClass = className || userClass || 'General';
      const url = targetClass
        ? `http://localhost:8080/api/students/class/${encodeURIComponent(targetClass)}`
        : 'http://localhost:8080/api/students';

      const response = await fetch(url);
      if (response.ok) {
        const dbStudents = await response.json();
        setStudents(dbStudents.map(s => ({
          ...s,
          editProgress: s.editProgress || 0
        })));
      } else {
        setStudents([]);
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };
  const fetchMyProgress = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/progress/student/${userId}`);
      if (response.ok) {
        setMyProgress(await response.json());
      }
    } catch (err) {
      console.error('Error fetching progress:', err);
    }
  };

  const handleUpdateProgressValue = (id, val) => {
    setStudents(students.map(s => s.id === id ? { ...s, editProgress: parseInt(val) || 0 } : s));
  };

  const saveProgress = async (student) => {
    try {
      const response = await fetch('http://localhost:8080/api/progress/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: student.id,
          subject: student.subject || 'Academic Performance',
          marks: student.editProgress,
          grade: student.editProgress >= 90 ? 'A+' : student.editProgress >= 80 ? 'A' : student.editProgress >= 70 ? 'B' : 'C'
        })
      });

      if (response.ok) {
        setMessage({ type: 'success', text: `Progress updated for ${student.name}` });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    } catch (err) {
      setMessage({ type: 'danger', text: 'Failed to update progress.' });
    }
  };

  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const renderTeacherView = () => (
    <div className="animate-fadeIn">
      <Card className="border-0 shadow-sm rounded-5 overflow-hidden mb-4">
        <Card.Header className="bg-white border-0 p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <h5 className="fw-bold mb-0 text-dark">Class {userClass} - Performance Tuning</h5>
            <small className="text-muted italic">Adjust student scores and proficiency levels.</small>
          </div>
          <div className="d-flex align-items-center bg-light rounded-pill px-3 py-2 border shadow-none" style={{ minWidth: '250px' }}>
            <Search size={16} className="text-muted me-2" />
            <Form.Control
              placeholder="Search student name..."
              size="sm"
              className="bg-transparent border-0 p-0 focus-none fw-semibold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr className="small text-uppercase text-muted fw-bold border-bottom">
                  <th className="p-4 ps-5">Student Identity</th>
                  <th className="p-4" style={{ width: '45%' }}>Proficiency Score</th>
                  <th className="p-4 text-center">Commit Changes</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="3" className="text-center py-5 text-muted">Analyzing class data...</td></tr>
                ) : filteredStudents.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-5 text-muted italic">No matching students found in this class.</td></tr>
                ) : (
                  filteredStudents.map((s) => (
                    <tr key={s.id} className="border-bottom border-light">
                      <td className="p-4 ps-5">
                        <div className="fw-bold text-dark">{s.name}</div>
                        <div className="text-muted x-small fw-semibold">REF: STU-{s.id}</div>
                      </td>
                      <td className="p-4">
                        <div className="d-flex align-items-center mb-2">
                          <Form.Range
                            value={s.editProgress}
                            onChange={(e) => handleUpdateProgressValue(s.id, e.target.value)}
                            className="flex-grow-1 me-4 accent-purple"
                          />
                          <Badge bg="primary" className="bg-opacity-10 text-primary border-primary border border-opacity-25 rounded-pill px-3 py-2 shadow-sm" style={{ minWidth: '60px' }}>
                            {s.editProgress}%
                          </Badge>
                        </div>
                        <ProgressBar now={s.editProgress} variant="primary" style={{ height: '4px' }} className="rounded-pill bg-light" />
                      </td>
                      <td className="p-4 text-center">
                        <Button
                          variant="light"
                          size="sm"
                          className="rounded-pill px-4 py-2 d-flex align-items-center mx-auto shadow-xs border fw-bold hover-bg-primary hover-white transition-all"
                          onClick={() => saveProgress(s)}
                        >
                          <Save size={14} className="me-2" /> Sync Data
                        </Button>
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

  const renderStudentView = () => (
    <div className="animate-fadeIn">
      <Row className="g-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-5 h-100 overflow-hidden">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Subject Mastery Report</h5>
              <div className="d-flex align-items-center x-small fw-bold text-success bg-success bg-opacity-10 rounded-pill px-3 py-1 border border-success border-opacity-25">
                <CheckCircle size={12} className="me-1" /> Live Updates
              </div>
            </Card.Header>
            <Card.Body className="p-4">
              {myProgress.length === 0 ? (
                <div className="text-center py-5">
                  <BarChart3 size={48} className="text-muted opacity-25 mb-3 mx-auto" />
                  <p className="text-muted fw-semibold">No performance data published yet.</p>
                </div>
              ) : (
                myProgress.map((item, idx) => (
                  <div key={idx} className="mb-5 last-mb-0">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <span className="fw-bold text-dark fs-6">{item.subject}</span>
                        <Badge bg="light" text="dark" className="ms-2 border rounded-pill small px-2">Grade {item.grade}</Badge>
                      </div>
                      <span className="fw-bold text-primary fs-5">{item.marks}%</span>
                    </div>
                    <div className="progress rounded-pill bg-light" style={{ height: '10px' }}>
                      <div className="progress-bar bg-gradient-primary rounded-pill shadow-sm" style={{ width: `${item.marks}%` }}></div>
                    </div>
                  </div>
                ))
              )}

              <div className="mt-5 p-4 rounded-5 bg-gradient-info bg-opacity-10 border border-info border-opacity-10 position-relative overflow-hidden" style={{ background: 'rgba(6, 182, 212, 0.05)' }}>
                <div className="position-absolute top-0 end-0 opacity-10 mt-n3 me-n3">
                  <TrendingUp size={100} />
                </div>
                <div className="d-flex align-items-center position-relative z-1">
                  <div className="bg-white p-3 rounded-4 shadow-sm me-4 text-success">
                    <TrendingUp size={28} />
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Growth Identified</h6>
                    <p className="small text-muted mb-0">Your overall subject mastery has increased by <strong className="text-success">5.4%</strong> since the last assessment period.</p>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-lg rounded-5 bg-gradient-primary text-white h-100 overflow-hidden position-relative">
            <div className="position-absolute top-0 end-0 opacity-10 mt-n5 me-n5">
              <Award size={250} />
            </div>
            <Card.Body className="p-5 d-flex flex-column justify-content-center text-center position-relative z-1">
              <div className="bg-white bg-opacity-20 p-4 rounded-circle d-inline-flex mx-auto mb-4 animate-float shadow-2xl">
                <Award size={64} className="text-white" />
              </div>
              <h2 className="fw-bold mb-2">Academic Elite</h2>
              <p className="opacity-75 lead px-2">Your exceptional focus and consistency place you among the top performers globally.</p>
              <div className="mt-5 pt-4 border-top border-white border-opacity-20">
                <div className="x-small text-uppercase tracking-widest opacity-75 mb-2 fw-bold">Performance Target</div>
                <div className="display-3 fw-bold mb-0">95<small className="fs-4 opacity-75">%</small></div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  return (
    <div className="py-4 px-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <Activity className="text-primary me-2" /> Academic Progress
          </h2>
          <p className="text-muted mb-0">Insightful performance tracking and curriculum mastery reports.</p>
        </div>
        <div className="d-flex align-items-center bg-white shadow-sm p-2 px-4 rounded-pill border border-primary border-opacity-10">
          <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
            <TrendingUp size={18} className="text-primary" />
          </div>
          <span className="fw-bold text-dark small text-uppercase tracking-wider">{role} Intelligence</span>
        </div>
      </div>

      {message.text && (
        <Alert variant={message.type} className="rounded-4 border-0 shadow-lg d-flex align-items-center mb-5 animate-fadeIn">
          <CheckCircle size={20} className="me-2 text-success" />
          <span className="fw-bold">{message.text}</span>
        </Alert>
      )}

      {role === 'teacher' && renderTeacherView()}
      {role === 'student' && renderStudentView()}
      {(role === 'admin' || role === 'counselor') && (
        <div className="text-center py-5 my-5">
          <div className="icon-box bg-light mb-4 shadow-sm mx-auto">
            <BarChart3 size={48} className="text-muted opacity-25" />
          </div>
          <h4 className="fw-bold text-dark">Institutional Performance Panel</h4>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
            We are aggregating class-wide performance metrics. Comprehensive analytics for management roles will be available in the next system update.
          </p>
          <Button variant="outline-primary" className="rounded-pill px-5 py-2 border-2 fw-bold mt-3 shadow-sm" disabled>
            Request Access
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProgressPage;
