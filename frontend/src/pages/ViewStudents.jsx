import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Badge, Row, Col, InputGroup, Form, Modal } from 'react-bootstrap';
import {
  Users,
  Search,
  Filter,
  Calendar,
  CheckCircle,
  XCircle,
  Eye,
  RefreshCw
} from 'lucide-react';

const ViewStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [attendanceHistory, setAttendanceHistory] = useState([]);

  const userRole = localStorage.getItem('userRole');
  const userClass = localStorage.getItem('userClass');
  // Default to true (Show All) for Admin, Counselor AND Teacher to match user request
  const [viewMode, setViewAll] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, [userClass, userRole, viewMode]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      // Force fetching ALL students like the Admin page
      const url = 'http://localhost:8080/api/students';

      console.log(`[${userRole}] Fetching all students from:`, url);
      const response = await fetch(url);
      if (response.ok) {
        const dbStudents = await response.json();
        console.log('Fetched students count:', dbStudents.length);
        setStudents(dbStudents);
      } else {
        console.error('Failed to fetch students:', response.status);
        setStudents([]);
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendanceHistory = async (student) => {
    setSelectedStudent(student);
    try {
      const response = await fetch(`http://localhost:8080/api/attendance/student/${student.id}`);
      if (response.ok) {
        setAttendanceHistory(await response.json());
        setShowHistoryModal(true);
      }
    } catch (err) {
      console.error('Error fetching attendance:', err);
    }
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.id && s.id.toString().includes(searchTerm))
  );

  return (
    <div className="py-4 px-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Student Directory</h2>
          <p className="text-muted mb-0">
            {userClass && userClass !== 'General' ? `Viewing students for Class: ${userClass}` : 'Viewing all students in the system'}
          </p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="light" className="rounded-pill border shadow-sm px-3 py-2 fw-bold text-muted" onClick={fetchStudents}>
            <RefreshCw size={18} className={`me-2 ${loading ? 'animate-spin' : ''}`} />
            Sync Database
          </Button>
          <div className="d-flex align-items-center bg-white shadow-sm p-2 px-3 rounded-pill border">
            <Users size={20} className="me-2 text-primary" />
            <span className="fw-bold text-dark small text-uppercase">{students.length} Total Students</span>
          </div>
        </div>
      </div>

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <Card.Header className="bg-white border-0 p-4 pb-0">
          <Row className="g-3">
            <Col md={6}>
              <InputGroup className="rounded-pill border shadow-sm overflow-hidden">
                <InputGroup.Text className="bg-white border-0 ps-3">
                  <Search size={18} className="text-muted" />
                </InputGroup.Text>
                <Form.Control
                  placeholder="Search by name, email or ID..."
                  className="border-0 py-2 focus-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={6} className="text-md-end">
              <div className="d-flex justify-content-md-end gap-2 align-items-center">
                {userRole === 'teacher' && (
                  <Form.Check
                    type="switch"
                    id="view-all-switch"
                    label={viewMode ? "Showing All Students" : `Showing Class: ${userClass || 'General'}`}
                    checked={viewMode}
                    onChange={() => setViewAll(!viewMode)}
                    className="fw-bold text-muted small me-3"
                  />
                )}
                <Button variant="light" className="rounded-pill border shadow-sm px-3 py-2">
                  <Filter size={18} className="me-2" /> Filter List
                </Button>
              </div>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive mt-3">
            <Table hover className="align-middle mb-0">
              <thead className="bg-light">
                <tr className="small text-uppercase text-muted fw-bold border-0">
                  <th className="py-3 ps-4">Student ID</th>
                  <th className="py-3">Full Name</th>
                  <th className="py-3">Contact Email</th>
                  <th className="py-3 text-center">Batch / Class</th>
                  <th className="py-3">Account Status</th>
                  <th className="py-3 text-center">Attendance</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="text-center py-5">Loading student data...</td></tr>
                ) : filteredStudents.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-5">No students found.</td></tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="border-bottom">
                      <td className="py-3 ps-4">
                        <span className="badge bg-gradient-info rounded-pill px-3 py-2 shadow-xs">
                          STU-{student.id?.toString().padStart(3, '0')}
                        </span>
                      </td>
                      <td className="py-3 fw-bold text-dark">{student.name}</td>
                      <td className="py-3 text-muted small">{student.email}</td>
                      <td className="py-3 text-center">
                        <Badge bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2">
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
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="rounded-pill px-3 fw-bold"
                          onClick={() => fetchAttendanceHistory(student)}
                        >
                          <Eye size={14} className="me-1" /> View Logs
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

      {/* Attendance History Modal */}
      <Modal show={showHistoryModal} onHide={() => setShowHistoryModal(false)} centered size="md">
        <Modal.Header closeButton className="border-0 p-4 pb-0">
          <Modal.Title className="fw-bold d-flex align-items-center">
            <Calendar className="me-2 text-primary" size={24} />
            Attendance: {selectedStudent?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <div className="attendance-timeline">
            {attendanceHistory.length === 0 ? (
              <p className="text-center text-muted py-4">No attendance records found for this student.</p>
            ) : (
              attendanceHistory.map((log, idx) => (
                <div key={log.id} className={`d-flex justify-content-between align-items-center p-3 rounded-4 mb-2 ${log.status === 'Present' ? 'bg-success-subtle bg-opacity-10' : 'bg-danger-subtle bg-opacity-10'}`}>
                  <div className="d-flex align-items-center">
                    <div className={`p-2 rounded-circle me-3 ${log.status === 'Present' ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                      {log.status === 'Present' ? <CheckCircle size={16} /> : <XCircle size={16} />}
                    </div>
                    <div>
                      <div className="fw-bold text-dark small">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                      <small className="text-muted">Recorded by Teacher Portal</small>
                    </div>
                  </div>
                  <Badge bg={log.status === 'Present' ? 'success' : 'danger'} className="rounded-pill px-3 py-2">
                    {log.status}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </Modal.Body>
        <Modal.Footer className="border-0 p-4 pt-0">
          <Button variant="light" className="w-100 rounded-pill py-2 fw-bold" onClick={() => setShowHistoryModal(false)}>Close Window</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ViewStudents;
