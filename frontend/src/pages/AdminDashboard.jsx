import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import {
  Users,
  UserCheck,
  CalendarCheck,
  PlusCircle,
  Activity,
  Layers,
  Trash2,
  AlertCircle,
  DollarSign,
  BookOpen,
  TrendingUp
} from 'lucide-react';
const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    attendanceRate: '94.2%'
  });
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [showClassModal, setShowClassModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [currentClass, setCurrentClass] = useState(null);
  const [newClassData, setNewClassData] = useState({ name: '', description: '' });
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [debugUsers, setDebugUsers] = useState([]);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDebugUsers = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/admin/stats/debug/all-users');
      if (res.ok) setDebugUsers(await res.json());
      setShowDebug(true);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const [statsRes, classesRes, teachersRes] = await Promise.all([
        fetch('http://localhost:8080/api/admin/stats'),
        fetch('http://localhost:8080/api/classes'),
        fetch('http://localhost:8080/api/teachers')
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (classesRes.ok) setClasses(await classesRes.json());
      if (teachersRes.ok) setTeachers(await teachersRes.json());
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const handleAddClass = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newClassData)
      });
      if (response.ok) {
        setShowClassModal(false);
        setNewClassData({ name: '', description: '' });
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error adding class:', err);
    }
  };

  const handleAssignTeacher = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8080/api/classes/${currentClass.id}/assign-teacher/${selectedTeacherId}`, {
        method: 'POST'
      });
      if (response.ok) {
        setShowAssignModal(false);
        setSelectedTeacherId('');
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error assigning teacher:', err);
    }
  };

  const handleDeleteClass = async (id) => {
    if (window.confirm('Delete this class?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/classes/${id}`, { method: 'DELETE' });
        if (response.ok) fetchDashboardData();
      } catch (err) {
        console.error('Error deleting class:', err);
      }
    }
  };

  const dashboardStats = [
    { title: 'Total Students', value: stats.totalStudents, icon: <Users size={24} />, gradient: 'bg-gradient-primary' },
    { title: 'Total Teachers', value: stats.totalTeachers, icon: <UserCheck size={24} />, gradient: 'bg-gradient-success' },
    { title: 'Total Classes', value: stats.totalClasses, icon: <Layers size={24} />, gradient: 'bg-gradient-info' },
    { title: 'Attendance Rate', value: stats.attendanceRate, icon: <CalendarCheck size={24} />, gradient: 'bg-gradient-warning' },
  ];

  return (
    <div className="py-4 px-3 animate-fadeIn">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <Activity className="text-primary me-2" /> Admin Dashboard
          </h2>
          <p className="text-muted mb-0">Central command for institutional management and system oversight.</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-danger" className="px-4 py-2 rounded-pill fw-bold shadow-sm" onClick={fetchDebugUsers}>
            System Diagnostics
          </Button>
          <Button className="btn-vibrant px-4 py-2 rounded-pill fw-bold shadow-sm d-flex align-items-center" onClick={() => setShowClassModal(true)}>
            <PlusCircle size={18} className="me-2" />
            Create New Class
          </Button>
        </div>
      </div>

      <Modal show={showDebug} onHide={() => setShowDebug(false)} size="xl" scrollable>
        <Modal.Header closeButton>
          <Modal.Title>Database Integrity Audit (All Users)</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table striped bordered hover size="sm">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Class</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {debugUsers.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><Badge bg="info">{u.role}</Badge></td>
                  <td>{u.className || 'NULL'}</td>
                  <td>{u.status}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Modal.Body>
      </Modal>

      {/* Statistics Cards */}
      <Row className="g-4 mb-5">
        {dashboardStats.map((stat, index) => (
          <Col md={6} lg={3} key={index}>
            <Card className="feature-card h-100 shadow-sm border-0">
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

      {/* Charts Section */}
      <Row className="g-4 mb-5">
        <Col xl={4} md={6}>
          <Card className="border-0 shadow-sm rounded-5 h-100">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="p-2 bg-primary bg-opacity-10 rounded-3 me-3">
                  <DollarSign className="text-primary" size={24} />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-0">Fees Management</h5>
                  <small className="text-muted">Collected vs Pending Fees</small>
                </div>
              </div>
              
              <div className="position-relative" style={{ height: '220px' }}>
                <svg viewBox="0 0 400 220" width="100%" height="100%" style={{ overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="collectedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                    <linearGradient id="pendingGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#fdba74" />
                    </linearGradient>
                  </defs>
                  
                  {/* Y-axis helper lines */}
                  <line x1="30" y1="40" x2="380" y2="40" stroke="#f3f4f6" strokeWidth="1" />
                  <line x1="30" y1="90" x2="380" y2="90" stroke="#f3f4f6" strokeWidth="1" />
                  <line x1="30" y1="140" x2="380" y2="140" stroke="#f3f4f6" strokeWidth="1" />
                  <line x1="30" y1="190" x2="380" y2="190" stroke="#e5e7eb" strokeWidth="1" />
                  
                  {/* Jan */}
                  <rect x="50" y="90" width="14" height="100" rx="4" fill="url(#collectedGrad)" />
                  <rect x="68" y="160" width="14" height="30" rx="4" fill="url(#pendingGrad)" />
                  
                  {/* Feb */}
                  <rect x="100" y="80" width="14" height="110" rx="4" fill="url(#collectedGrad)" />
                  <rect x="118" y="165" width="14" height="25" rx="4" fill="url(#pendingGrad)" />
                  
                  {/* Mar */}
                  <rect x="150" y="70" width="14" height="120" rx="4" fill="url(#collectedGrad)" />
                  <rect x="168" y="150" width="14" height="40" rx="4" fill="url(#pendingGrad)" />
                  
                  {/* Apr */}
                  <rect x="200" y="55" width="14" height="135" rx="4" fill="url(#collectedGrad)" />
                  <rect x="218" y="145" width="14" height="45" rx="4" fill="url(#pendingGrad)" />
                  
                  {/* May */}
                  <rect x="250" y="50" width="14" height="140" rx="4" fill="url(#collectedGrad)" />
                  <rect x="268" y="152" width="14" height="38" rx="4" fill="url(#pendingGrad)" />
                  
                  {/* Jun */}
                  <rect x="300" y="40" width="14" height="150" rx="4" fill="url(#collectedGrad)" />
                  <rect x="318" y="140" width="14" height="50" rx="4" fill="url(#pendingGrad)" />
                  
                  {/* Labels */}
                  <text x="66" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Jan</text>
                  <text x="116" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Feb</text>
                  <text x="166" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Mar</text>
                  <text x="216" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Apr</text>
                  <text x="266" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">May</text>
                  <text x="316" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Jun</text>

                  {/* Y labels */}
                  <text x="20" y="44" textAnchor="end" fill="#9ca3af" fontSize="9">50k</text>
                  <text x="20" y="94" textAnchor="end" fill="#9ca3af" fontSize="9">30k</text>
                  <text x="20" y="144" textAnchor="end" fill="#9ca3af" fontSize="9">10k</text>
                  <text x="20" y="194" textAnchor="end" fill="#9ca3af" fontSize="9">0</text>
                </svg>
              </div>

              <div className="d-flex justify-content-center gap-4 mt-3 small">
                <div className="d-flex align-items-center">
                  <span className="d-inline-block rounded-circle me-2" style={{ width: '12px', height: '12px', backgroundColor: '#4f46e5' }}></span>
                  <span className="text-muted fw-semibold">Collected</span>
                </div>
                <div className="d-flex align-items-center">
                  <span className="d-inline-block rounded-circle me-2" style={{ width: '12px', height: '12px', backgroundColor: '#f97316' }}></span>
                  <span className="text-muted fw-semibold">Pending</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={4} md={6}>
          <Card className="border-0 shadow-sm rounded-5 h-100">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="p-2 bg-success bg-opacity-10 rounded-3 me-3">
                  <TrendingUp className="text-success" size={24} />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-0">Admission Leads</h5>
                  <small className="text-muted">Monthly Lead Funnel & Conversions</small>
                </div>
              </div>

              <div className="position-relative" style={{ height: '220px' }}>
                <svg viewBox="0 0 400 220" width="100%" height="100%" style={{ overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ec4899" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="30" y1="40" x2="380" y2="40" stroke="#f3f4f6" strokeWidth="1" />
                  <line x1="30" y1="90" x2="380" y2="90" stroke="#f3f4f6" strokeWidth="1" />
                  <line x1="30" y1="140" x2="380" y2="140" stroke="#f3f4f6" strokeWidth="1" />
                  <line x1="30" y1="190" x2="380" y2="190" stroke="#e5e7eb" strokeWidth="1" />

                  {/* Area path */}
                  <path 
                    d="M 50 190 L 50 150 C 90 140, 110 110, 120 110 C 150 110, 170 135, 185 135 C 220 135, 230 80, 250 80 C 270 80, 290 65, 315 65 C 330 65, 335 45, 350 45 L 350 190 Z" 
                    fill="url(#areaGrad)" 
                  />
                  
                  {/* Stroke line path */}
                  <path 
                    d="M 50 150 C 90 140, 110 110, 120 110 C 150 110, 170 135, 185 135 C 220 135, 230 80, 250 80 C 270 80, 290 65, 315 65 C 330 65, 335 45, 350 45" 
                    fill="none" 
                    stroke="url(#lineGrad)" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                  />

                  {/* Dots on the path */}
                  <circle cx="50" cy="150" r="4.5" fill="#ec4899" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="120" cy="110" r="4.5" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="185" cy="135" r="4.5" fill="#d946ef" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="250" cy="80" r="4.5" fill="#a855f7" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="315" cy="65" r="4.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="350" cy="45" r="4.5" fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />

                  {/* Labels */}
                  <text x="50" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Jan</text>
                  <text x="120" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Feb</text>
                  <text x="185" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Mar</text>
                  <text x="250" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Apr</text>
                  <text x="315" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">May</text>
                  <text x="350" y="210" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">Jun</text>

                  {/* Y labels */}
                  <text x="20" y="44" textAnchor="end" fill="#9ca3af" fontSize="9">300</text>
                  <text x="20" y="94" textAnchor="end" fill="#9ca3af" fontSize="9">200</text>
                  <text x="20" y="144" textAnchor="end" fill="#9ca3af" fontSize="9">100</text>
                  <text x="20" y="194" textAnchor="end" fill="#9ca3af" fontSize="9">0</text>
                </svg>
              </div>

              <div className="d-flex justify-content-center gap-4 mt-3 small">
                <div className="d-flex align-items-center">
                  <span className="d-inline-block rounded-circle me-2" style={{ width: '12px', height: '12px', backgroundColor: '#ec4899' }}></span>
                  <span className="text-muted fw-semibold">New Leads</span>
                </div>
                <div className="d-flex align-items-center">
                  <span className="d-inline-block rounded-circle me-2" style={{ width: '12px', height: '12px', backgroundColor: '#8b5cf6' }}></span>
                  <span className="text-muted fw-semibold">Conversions</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={4} md={12}>
          <Card className="border-0 shadow-sm rounded-5 h-100">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="p-2 bg-info bg-opacity-10 rounded-3 me-3">
                  <BookOpen className="text-info" size={24} />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-0">Course Distribution</h5>
                  <small className="text-muted">Student Enrollment by Department</small>
                </div>
              </div>

              <div className="d-flex flex-row align-items-center justify-content-around py-3" style={{ height: '220px' }}>
                <div style={{ width: '140px', height: '140px', position: 'relative' }}>
                  <svg viewBox="0 0 200 200" width="100%" height="100%">
                    {/* Circumference = 2 * PI * 70 = 439.82 */}
                    {/* CS: 40% (175.9) */}
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="70" 
                      fill="transparent" 
                      stroke="#8b5cf6" 
                      strokeWidth="18" 
                      strokeDasharray="175.9 263.9" 
                      strokeDashoffset="0" 
                      transform="rotate(-90 100 100)"
                    />
                    {/* Electronics: 30% (131.9) */}
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="70" 
                      fill="transparent" 
                      stroke="#06b6d4" 
                      strokeWidth="18" 
                      strokeDasharray="131.9 307.9" 
                      strokeDashoffset="-175.9" 
                      transform="rotate(-90 100 100)"
                    />
                    {/* Management: 18% (79.2) */}
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="70" 
                      fill="transparent" 
                      stroke="#f43f5e" 
                      strokeWidth="18" 
                      strokeDasharray="79.2 360.6" 
                      strokeDashoffset="-307.8" 
                      transform="rotate(-90 100 100)"
                    />
                    {/* Sciences: 12% (52.8) */}
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="70" 
                      fill="transparent" 
                      stroke="#eab308" 
                      strokeWidth="18" 
                      strokeDasharray="52.8 387.0" 
                      strokeDashoffset="-387.0" 
                      transform="rotate(-90 100 100)"
                    />
                  </svg>
                  <div className="position-absolute top-50 start-50 translate-middle text-center">
                    <div className="fw-bold text-dark fs-5">12</div>
                    <div className="text-muted uppercase fw-bold tracking-wider" style={{ fontSize: '9px' }}>Courses</div>
                  </div>
                </div>
                
                <div className="d-flex flex-column gap-2 ms-2">
                  <div className="d-flex align-items-center">
                    <span className="d-inline-block rounded-circle me-2" style={{ width: '10px', height: '10px', backgroundColor: '#8b5cf6' }}></span>
                    <span className="text-muted small fw-semibold">CS (40%)</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="d-inline-block rounded-circle me-2" style={{ width: '10px', height: '10px', backgroundColor: '#06b6d4' }}></span>
                    <span className="text-muted small fw-semibold">ECE (30%)</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="d-inline-block rounded-circle me-2" style={{ width: '10px', height: '10px', backgroundColor: '#f43f5e' }}></span>
                    <span className="text-muted small fw-semibold">MBA (18%)</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="d-inline-block rounded-circle me-2" style={{ width: '10px', height: '10px', backgroundColor: '#eab308' }}></span>
                    <span className="text-muted small fw-semibold">Science (12%)</span>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={12}>
          <Card className="border-0 shadow-sm rounded-5 overflow-hidden">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-dark">Class & Faculty Distribution</h5>
              <Badge bg="primary" className="bg-opacity-10 text-primary border-primary border border-opacity-25 rounded-pill px-3 py-2">
                Real-time Status
              </Badge>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="table-responsive">
                <Table hover borderless className="align-middle mb-0">
                  <thead>
                    <tr className="small text-uppercase text-muted fw-bold border-bottom">
                      <th className="py-3 px-3">Class Name</th>
                      <th className="py-3">Faculty In-Charge</th>
                      <th className="py-3">Description</th>
                      <th className="py-3 text-end">Management</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.length === 0 ? (
                      <tr><td colSpan="4" className="text-center py-5 text-muted italic">No classes available. Start by creating one!</td></tr>
                    ) : (
                      classes.map((cls) => (
                        <tr key={cls.id} className="border-bottom border-light">
                          <td className="py-3 px-3 fw-bold text-dark">{cls.name}</td>
                          <td className="py-3">
                            {cls.teacher ? (
                              <div className="d-flex align-items-center text-success fw-semibold bg-success bg-opacity-10 rounded-pill px-3 py-1 d-inline-flex">
                                <UserCheck size={14} className="me-2" /> {cls.teacher.name}
                              </div>
                            ) : (
                              <div className="d-flex align-items-center text-danger fw-semibold bg-danger bg-opacity-10 rounded-pill px-3 py-1 d-inline-flex">
                                <AlertCircle size={14} className="me-2" /> Unassigned
                              </div>
                            )}
                          </td>
                          <td className="py-3 text-muted small">{cls.description || 'N/A'}</td>
                          <td className="py-3 text-end">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="rounded-pill px-3 me-2 fw-bold"
                              onClick={() => { setCurrentClass(cls); setShowAssignModal(true); }}
                            >
                              Assign
                            </Button>
                            <Button
                              variant="light"
                              size="sm"
                              className="rounded-circle p-2 text-danger border shadow-sm hover-bg-danger hover-white transition-all"
                              onClick={() => handleDeleteClass(cls.id)}
                            >
                              <Trash2 size={14} />
                            </Button>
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


      </Row>

      {/* Modals remain mostly same but with rounded-5 and primary-purple theme */}
      {/* Create Class Modal */}
      <Modal show={showClassModal} onHide={() => setShowClassModal(false)} centered contentClassName="rounded-5 border-0 shadow-2xl">
        <Modal.Header closeButton className="border-0 pb-0 pt-4 px-4">
          <Modal.Title className="fw-bold text-dark">Create New Class</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddClass}>
          <Modal.Body className="p-4">
            <Form.Group className="mb-4">
              <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Class Name</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="e.g., Mathematics 101"
                className="rounded-4 py-2 border-light bg-light"
                value={newClassData.name}
                onChange={(e) => setNewClassData({ ...newClassData, name: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-0">
              <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Brief class description..."
                className="rounded-4 border-light bg-light"
                value={newClassData.description}
                onChange={(e) => setNewClassData({ ...newClassData, description: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0 px-4 pb-4">
            <Button variant="light" onClick={() => setShowClassModal(false)} className="rounded-pill px-4 fw-bold">Cancel</Button>
            <Button className="btn-vibrant rounded-pill px-4 shadow-sm" type="submit">Create Class</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Assign Teacher Modal */}
      <Modal show={showAssignModal} onHide={() => setShowAssignModal(false)} centered contentClassName="rounded-5 border-0 shadow-2xl">
        <Modal.Header closeButton className="border-0 pb-0 pt-4 px-4">
          <Modal.Title className="fw-bold text-dark">Assign Faculty</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAssignTeacher}>
          <Modal.Body className="p-4">
            <p className="text-muted small mb-4">Assigning a teacher to <strong>{currentClass?.name}</strong> will grant them full access to student records in this class.</p>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider">Select Teacher</Form.Label>
              <Form.Select
                required
                className="rounded-4 py-2 border-light bg-light"
                value={selectedTeacherId}
                onChange={(e) => setSelectedTeacherId(e.target.value)}
              >
                <option value="">Choose a faculty member...</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.name} ({t.subject || 'General'})</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0 px-4 pb-4">
            <Button variant="light" onClick={() => setShowAssignModal(false)} className="rounded-pill px-4 fw-bold">Cancel</Button>
            <Button className="btn-vibrant rounded-pill px-4 shadow-sm" type="submit">Assign Now</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
