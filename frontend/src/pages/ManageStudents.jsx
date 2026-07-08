import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Badge, Row, Col, InputGroup, Form, Alert } from 'react-bootstrap';
import {
  Users,
  UserPlus,
  Search,
  Edit,
  Trash2,
  Filter,
  CheckCircle,
  AlertCircle,
  X,
  GraduationCap
} from 'lucide-react';
import StudentForm from '../components/StudentForm';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentStudent, setCurrentModalStudent] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/students');
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      } else {
        setError('Failed to fetch students.');
      }
    } catch (err) {
      setError('Connection error. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = () => {
    setCurrentModalStudent(null);
    setShowModal(true);
  };

  const handleEditStudent = (student) => {
    setCurrentModalStudent(student);
    setShowModal(true);
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/students/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          setSuccessMessage('Student deleted successfully.');
          fetchStudents();
          setTimeout(() => setSuccessMessage(''), 3000);
        } else {
          setError('Failed to delete student.');
        }
      } catch (err) {
        setError('Connection error.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    const url = currentStudent
      ? `http://localhost:8080/api/students/${currentStudent.id}`
      : 'http://localhost:8080/api/students';

    const method = currentStudent ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage(`Student ${currentStudent ? 'updated' : 'added'} successfully.`);
        setShowModal(false);
        fetchStudents();
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        const data = await response.json().catch(() => ({ error: 'Operation failed.' }));
        setError(data.error || 'Operation failed.');
      }
    } catch (err) {
      setError('Connection error.');
    }
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.id && s.id.toString().includes(searchTerm))
  );

  return (
    <div className="py-4 px-3 animate-fadeIn">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <GraduationCap className="text-primary me-2" /> Student Enrollment
          </h2>
          <p className="text-muted mb-0">Manage active enrollments, student records, and class affiliations.</p>
        </div>
        <Button
          className="btn-vibrant rounded-pill px-4 py-2 d-flex align-items-center shadow-sm"
          onClick={handleAddStudent}
        >
          <UserPlus size={18} className="me-2" />
          Enroll New Student
        </Button>
      </div>

      {successMessage && (
        <Alert variant="success" className="rounded-4 border-0 shadow-lg d-flex align-items-center mb-4 animate-fadeIn">
          <CheckCircle size={20} className="me-2" />
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert variant="danger" className="rounded-4 border-0 shadow-lg d-flex align-items-center mb-4 animate-fadeIn">
          <AlertCircle size={20} className="me-2" />
          {error}
          <X size={20} className="ms-auto cursor-pointer" onClick={() => setError('')} />
        </Alert>
      )}

      <Card className="border-0 shadow-sm rounded-5 overflow-hidden">
        <Card.Header className="bg-white border-0 p-4">
          <Row className="g-3 align-items-center">
            <Col md={6}>
              <InputGroup className="rounded-pill border shadow-sm overflow-hidden">
                <InputGroup.Text className="bg-white border-0 ps-3">
                  <Search size={18} className="text-muted" />
                </InputGroup.Text>
                <Form.Control
                  placeholder="Search students by name, email or ID..."
                  className="border-0 py-2 focus-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={6} className="text-md-end">
              <Button variant="light" className="rounded-pill border shadow-sm px-4 py-2 fw-bold text-muted small">
                <Filter size={16} className="me-2" /> All Classes
              </Button>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover borderless className="align-middle mb-0">
              <thead className="bg-light">
                <tr className="small text-uppercase text-muted fw-bold border-bottom">
                  <th className="py-3 ps-4">Student ID</th>
                  <th className="py-3">Full Name</th>
                  <th className="py-3">Contact Email</th>
                  <th className="py-3 text-center">Batch / Class</th>
                  <th className="py-3">Account Status</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <div className="spinner-border text-primary" role="status"></div>
                      <div className="mt-3 text-muted">Loading Student Database...</div>
                    </td>
                  </tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted italic">No students found.</td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="border-bottom border-light">
                      <td className="py-3 ps-4">
                        <span className="badge bg-gradient-info rounded-pill px-3 py-2 shadow-xs">
                          STU-{student.id?.toString().padStart(3, '0')}
                        </span>
                      </td>
                      <td className="py-3 fw-bold text-dark">{student.name}</td>
                      <td className="py-3 text-muted small">{student.email}</td>
                      <td className="py-3 text-center">
                        <Badge bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2">
                          {student.className || 'Pending'}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <div className="d-flex align-items-center">
                          <div className={`rounded-circle me-2 ${student.status === 'Active' ? 'bg-success' : 'bg-secondary'}`} style={{ width: '8px', height: '8px' }}></div>
                          <span className="small fw-semibold">{student.status || 'Active'}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center">
                        <div className="d-flex justify-content-center gap-2">
                          <Button
                            variant="light"
                            size="sm"
                            className="rounded-circle p-2 text-primary border shadow-sm hover-bg-primary hover-white transition-all"
                            onClick={() => handleEditStudent(student)}
                          >
                            <Edit size={16} />
                          </Button>
                          <Button
                            variant="light"
                            size="sm"
                            className="rounded-circle p-2 text-danger border shadow-sm hover-bg-danger hover-white transition-all"
                            onClick={() => handleDeleteStudent(student.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <StudentForm
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSubmit={handleFormSubmit}
        student={currentStudent}
      />
    </div>
  );
};

export default ManageStudents;
