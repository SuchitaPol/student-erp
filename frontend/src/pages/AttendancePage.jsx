import React, { useState, useEffect } from 'react';
import { Card, Table, Form, Row, Col, Badge, Button, Nav, InputGroup, Alert, ProgressBar } from 'react-bootstrap';
import {
  CalendarCheck,
  Search,
  CheckCircle,
  XCircle,
  Save,
  UserCheck,
  UserPlus,
  RefreshCw,
  Clock,
  History
} from 'lucide-react';
import StudentForm from '../components/StudentForm';

const AttendancePage = () => {
  const [activeTab, setActiveTab] = useState('mark');
  const [classList, setClassList] = useState([]);
  const [selectedClass, setSelectedClass] = useState('General'); // Default to General
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const userRole = localStorage.getItem('userRole');
  const userClass = localStorage.getItem('userClass');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    fetchStudentsAndStats(selectedClass);
  }, [selectedClass, selectedDate]);

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory();
    }
  }, [activeTab]);

  const fetchStudentsAndStats = async (className) => {
    setLoading(true);
    try {
      if (userRole === 'student') {
        let percentage = 0;
        try {
          const statsRes = await fetch(`http://localhost:8080/api/attendance/stats/${userId}`);
          if (statsRes.ok) percentage = await statsRes.json();
        } catch (e) { }

        setStudents([{
          id: userId,
          name: localStorage.getItem('userName'),
          email: localStorage.getItem('userEmail') || '',
          className: userClass,
          percentage: parseFloat(percentage).toFixed(1),
          status: 'Present'
        }]);
        setLoading(false);
        return;
      }

      // Normalize className
      const normalizedClass = (className === null || className === undefined ||
        className === '' || className === 'null' ||
        className === 'undefined' || className === 'General')
        ? 'General' : className;

      // 1. Fetch real students from DB
      const stuUrl = normalizedClass === 'General'
        ? 'http://localhost:8080/api/students'
        : `http://localhost:8080/api/students/class/${encodeURIComponent(normalizedClass)}`;

      const stuRes = await fetch(stuUrl);
      let dbStudents = [];
      if (stuRes.ok) {
        dbStudents = await stuRes.json();
      }

      // 2. Fetch existing attendance for this date and class
      const attUrl = `http://localhost:8080/api/attendance/filter?date=${selectedDate}&className=${encodeURIComponent(normalizedClass)}`;
      const attRes = await fetch(attUrl);
      let existingAttendance = [];
      if (attRes.ok) {
        existingAttendance = await attRes.json();
      }

      // 3. Merge stats and existing status
      const studentsWithStats = await Promise.all(dbStudents.map(async (s) => {
        let percentage = 0;
        try {
          const statsRes = await fetch(`http://localhost:8080/api/attendance/stats/${s.id}`);
          if (statsRes.ok) percentage = await statsRes.json();
        } catch (e) { }

        // Find if student was already marked today
        const existingRecord = existingAttendance.find(a => a.studentId === s.id);

        return {
          ...s,
          percentage: parseFloat(percentage).toFixed(1),
          status: existingRecord ? existingRecord.status : '' // Empty if not marked, or use existing
        };
      }));

      setStudents(studentsWithStats);
    } catch (err) {
      console.error('Error in fetchStudentsAndStats:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const url = userRole === 'student'
        ? `http://localhost:8080/api/attendance/student/${userId}`
        : 'http://localhost:8080/api/attendance/all';

      const response = await fetch(url);
      if (response.ok) setAttendanceHistory(await response.json());
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setStudents(students.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  const markAll = (status) => {
    setStudents(students.map(s => ({ ...s, status })));
  };

  const handleSave = async () => {
    if (students.length === 0) return;

    // Only send students that actually have an ID (real DB students)
    // Or we can try to save everyone - the backend "Upsert" logic we added will handle it
    const attendanceData = students.map(s => ({
      studentId: typeof s.id === 'number' ? s.id : null,
      studentName: s.name,
      className: selectedClass,
      teacherId: userId,
      date: selectedDate,
      status: s.status,
      email: s.email // Added email to help backend identify student if ID is missing
    }));

    try {
      const response = await fetch('http://localhost:8080/api/attendance/mark-bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendanceData)
      });

      if (response.ok) {
        setMessage({ type: 'success', text: `Attendance for ${selectedDate} saved successfully!` });
        fetchStudentsAndStats(selectedClass);
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Failed to save record.' }));
        setMessage({ type: 'danger', text: errorData.error || 'Failed to save record.' });
      }
    } catch (err) {
      setMessage({ type: 'danger', text: 'Connection error. Please check backend.' });
    }
  };

  const handleStudentSubmit = async (formData) => {
    try {
      const response = await fetch('http://localhost:8080/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Student synchronized successfully!' });
        setShowAddModal(false);
        fetchStudentsAndStats(selectedClass);
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        const data = await response.json().catch(() => ({ error: 'Operation failed.' }));
        setMessage({ type: 'danger', text: data.error || 'Operation failed.' });
      }
    } catch (err) {
      setMessage({ type: 'danger', text: 'Connection error.' });
    }
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-4 px-3 animate-fadeIn">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <CalendarCheck className="text-primary me-2" /> {userRole === 'student' ? 'My Attendance' : 'Attendance Registry'}
          </h2>
          <p className="text-muted mb-0">{userRole === 'student' ? 'View and manage your daily presence.' : 'Unified student presence management system.'}</p>
        </div>
        <div className="d-flex align-items-center bg-white shadow-sm p-2 px-4 rounded-pill border border-primary border-opacity-10">
          <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
            <UserCheck size={18} className="text-primary" />
          </div>
          <span className="fw-bold text-dark small text-uppercase tracking-wider">{userRole === 'student' ? 'Student' : 'Faculty'} Portal</span>
        </div>
      </div>

      {message.text && (
        <Alert variant={message.type} className="rounded-4 border-0 shadow-lg mb-4 animate-fadeIn d-flex align-items-center">
          {message.type === 'success' ? <CheckCircle size={20} className="me-2" /> : <XCircle size={20} className="me-2" />}
          {message.text}
        </Alert>
      )}

      <Card className="border-0 shadow-sm rounded-5 mb-5 overflow-hidden">
        <Card.Body className="p-0">
          <Nav variant="pills" className="bg-light p-2 gap-2" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
            <Nav.Item className="flex-grow-1">
              <Nav.Link eventKey="mark" className={`py-3 rounded-4 text-center fw-bold transition-all ${activeTab === 'mark' ? 'bg-gradient-primary text-white shadow-sm' : 'text-muted'}`}>
                {userRole === 'student' ? 'Register Presence' : 'Mark Daily Presence'}
              </Nav.Link>
            </Nav.Item>
            <Nav.Item className="flex-grow-1">
              <Nav.Link eventKey="history" className={`py-3 rounded-4 text-center fw-bold transition-all ${activeTab === 'history' ? 'bg-gradient-primary text-white shadow-sm' : 'text-muted'}`}>
                {userRole === 'student' ? 'My History' : 'Attendance Archive'}
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Card.Body>
      </Card>

      {activeTab === 'mark' ? (
        <>
          <Card className="border-0 shadow-sm rounded-5 mb-4">
            <Card.Body className="p-4">
              <Row className="g-4 mb-5 align-items-end pb-4 border-bottom border-light">
                {userRole !== 'student' && (
                  <Col md={4} lg={3}>
                    <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider mb-2 ms-1">Active Class</Form.Label>
                    <Form.Select className="rounded-4 py-2 border-light bg-light shadow-none fw-semibold" value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
                      <option value="">Choose Class...</option>
                      {classList.map(cls => <option key={cls.id} value={cls.name}>{cls.name}</option>)}
                    </Form.Select>
                  </Col>
                )}
                <Col md={4} lg={3}>
                  <Form.Label className="small fw-bold text-muted text-uppercase tracking-wider mb-2 ms-1">Session Date</Form.Label>
                  <Form.Control type="date" className="rounded-4 py-2 border-light bg-light shadow-none fw-semibold" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} disabled={userRole === 'student'} />
                </Col>
                <Col md={userRole === 'student' ? 8 : 4} lg={userRole === 'student' ? 9 : 6} className="text-md-end">
                  <div className="d-flex gap-2 justify-content-md-end flex-wrap">
                    {userRole !== 'student' && (
                      <>
                        <Button variant="primary" size="sm" className="rounded-pill px-3 py-2 fw-bold shadow-sm d-flex align-items-center" onClick={() => setShowAddModal(true)}>
                          <UserPlus size={16} className="me-2" /> Add Student
                        </Button>
                        <Button variant="light" size="sm" className="rounded-pill px-4 py-2 fw-bold border shadow-xs d-flex align-items-center" onClick={() => fetchStudentsAndStats(selectedClass)}>
                          <RefreshCw size={14} className="me-2" /> Refresh
                        </Button>
                        <div className="vr mx-2 d-none d-lg-block"></div>
                        <Button variant="success" size="sm" className="bg-opacity-10 text-success border-success border rounded-pill px-3 fw-bold" onClick={() => markAll('Present')} disabled={students.length === 0}>
                          All Present
                        </Button>
                        <Button variant="danger" size="sm" className="bg-opacity-10 text-danger border-danger border rounded-pill px-3 fw-bold" onClick={() => markAll('Absent')} disabled={students.length === 0}>
                          All Absent
                        </Button>
                      </>
                    )}
                    {userRole === 'student' && (
                      <div className="bg-light p-3 rounded-4 border w-100 text-start">
                        <small className="text-muted d-block mb-1 text-uppercase fw-bold x-small">Self-Service Portal</small>
                        <span className="fw-bold text-dark">Welcome back, {localStorage.getItem('userName')}. You are registering attendance for your session.</span>
                      </div>
                    )}
                  </div>
                </Col>
              </Row>

              <div className="table-responsive">
                <Table hover borderless className="align-middle mb-0">
                  <thead>
                    <tr className="small text-uppercase text-muted fw-bold border-bottom">
                      <th className="py-3 ps-4">Student ID</th>
                      <th className="py-3">Full Name</th>
                      <th className="py-3">Contact Email</th>
                      <th className="py-3 text-center">Batch / Class</th>
                      <th className="py-3">Status</th>
                      <th className="py-3 text-center">Attendance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr><td colSpan="6" className="text-center py-5 text-muted">Synchronizing roster...</td></tr>
                    ) : filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-5">
                          <div className="text-muted mb-3 italic">No students found for {selectedClass}.</div>
                          <Button className="btn-vibrant rounded-pill px-4 shadow-sm" onClick={() => setShowAddModal(true)}>
                            <UserPlus size={18} className="me-2" /> Enroll Student
                          </Button>
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((student) => (
                        <tr key={student.id} className="border-bottom border-light">
                          <td className="py-3 ps-4">
                            <span className="badge bg-gradient-primary rounded-pill px-3 py-2 shadow-xs fw-bold" style={{ fontSize: '11px' }}>
                              STU-{student.id?.toString().padStart(3, '0')}
                            </span>
                          </td>
                          <td className="py-3 fw-bold text-dark">{student.name}</td>
                          <td className="py-3 text-muted small">{student.email}</td>
                          <td className="py-3 text-center">
                            <Badge bg="info" className="bg-opacity-10 text-info border border-info border-opacity-25 rounded-pill px-3 py-2">
                              {student.className || 'General'}
                            </Badge>
                          </td>
                          <td className="py-3">
                            <div className="d-flex align-items-center">
                              <div className={`rounded-circle me-2 ${student.status === 'Active' ? 'bg-success' : 'bg-secondary'}`} style={{ width: '8px', height: '8px' }}></div>
                              <span className="small fw-semibold">{student.status || 'Active'}</span>
                            </div>
                          </td>
                          <td className="py-3 text-center">
                            <div className="d-inline-flex bg-light p-1 rounded-pill border shadow-inner">
                              <Button
                                variant={student.status === 'Present' ? 'success' : 'light'}
                                size="sm"
                                className={`rounded-pill px-4 fw-bold border-0 ${student.status === 'Present' ? 'shadow-sm text-white' : 'text-muted opacity-50'}`}
                                onClick={() => handleStatusChange(student.id, student.status === 'Present' ? '' : 'Present')}
                              >
                                Present
                              </Button>
                              <Button
                                variant={student.status === 'Absent' ? 'danger' : 'light'}
                                size="sm"
                                className={`rounded-pill px-4 fw-bold border-0 ${student.status === 'Absent' ? 'shadow-sm text-white' : 'text-muted opacity-50'}`}
                                onClick={() => handleStatusChange(student.id, student.status === 'Absent' ? '' : 'Absent')}
                              >
                                Absent
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>

              <div className="mt-5 text-center">
                <Button
                  className="btn-vibrant rounded-pill px-5 py-3 fw-bold shadow-lg d-flex align-items-center mx-auto"
                  onClick={handleSave}
                  disabled={students.length === 0 || loading}
                >
                  <Save size={20} className="me-2" />
                  {loading ? 'Processing...' : 'Finalize Attendance Record'}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </>
      ) : (
        <Card className="border-0 shadow-sm rounded-5">
          <Card.Header className="bg-white border-0 p-4">
            <InputGroup className="rounded-pill border shadow-sm overflow-hidden mb-3">
              <InputGroup.Text className="bg-white border-0 ps-3">
                <Search size={18} className="text-muted" />
              </InputGroup.Text>
              <Form.Control
                placeholder="Search history by name..."
                className="border-0 py-2 focus-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </InputGroup>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="table-responsive">
              <Table hover borderless className="mb-0 align-middle">
                <thead className="bg-light border-bottom">
                  <tr className="small text-uppercase text-muted fw-bold">
                    <th className="p-3 ps-4">Student Identity</th>
                    <th className="p-3 text-center">Classroom</th>
                    <th className="p-3 text-center">Session Date</th>
                    <th className="p-3 text-center">Status Badge</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceHistory.length === 0 ? (
                    <tr><td colSpan="4" className="text-center py-5 text-muted italic">No attendance history found.</td></tr>
                  ) : (
                    attendanceHistory
                      .filter(record => record.studentName?.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map(record => (
                        <tr key={record.id} className="border-bottom border-light">
                          <td className="p-3 ps-4 fw-bold text-dark">
                            <div className="d-flex align-items-center">
                              <History size={14} className="me-2 text-primary" />
                              {record.studentName}
                            </div>
                          </td>
                          <td className="p-3 text-center">
                            <Badge bg="info" className="bg-opacity-10 text-info border border-info border-opacity-25 rounded-pill px-3">{record.className}</Badge>
                          </td>
                          <td className="p-3 text-center text-muted small fw-semibold">
                            <div className="d-flex align-items-center justify-content-center">
                              <Clock size={12} className="me-1" />
                              {new Date(record.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                            </div>
                          </td>
                          <td className="p-3 text-center">
                            <Badge bg={record.status === 'Present' ? 'success' : 'danger'} className="rounded-pill px-3 py-2 fw-bold shadow-xs">
                              {record.status}
                            </Badge>
                          </td>
                        </tr>
                      ))
                  )}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>
      )}

      <StudentForm
        show={showAddModal}
        handleClose={() => setShowAddModal(false)}
        handleSubmit={handleStudentSubmit}
        student={null}
      />
    </div>
  );
};

export default AttendancePage;
