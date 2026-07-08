import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Badge, Row, Col, InputGroup, Form, Alert } from 'react-bootstrap';
import {
  UserPlus,
  Search,
  Edit,
  Trash2,
  Filter,
  CheckCircle,
  AlertCircle,
  X,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import TeacherForm from '../components/TeacherForm';

const ManageTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentTeacher, setCurrentModalTeacher] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/teachers');
      if (response.ok) {
        const data = await response.json();
        setTeachers(data);
      } else {
        setError('Failed to fetch teachers.');
      }
    } catch (err) {
      setError('Connection error. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeacher = () => {
    setCurrentModalTeacher(null);
    setShowModal(true);
  };

  const handleEditTeacher = (teacher) => {
    setCurrentModalTeacher(teacher);
    setShowModal(true);
  };

  const handleDeleteTeacher = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/teachers/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          setSuccessMessage('Teacher deleted successfully.');
          fetchTeachers();
          setTimeout(() => setSuccessMessage(''), 3000);
        } else {
          setError('Failed to delete teacher.');
        }
      } catch (err) {
        setError('Connection error.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    const url = currentTeacher
      ? `http://localhost:8080/api/teachers/${currentTeacher.id}`
      : 'http://localhost:8080/api/teachers';

    const method = currentTeacher ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage(`Teacher ${currentTeacher ? 'updated' : 'added'} successfully.`);
        setShowModal(false);
        fetchTeachers();
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        const data = await response.json().catch(() => ({ error: 'Operation failed.' }));
        setError(data.error || 'Operation failed.');
      }
    } catch (err) {
      setError('Connection error.');
    }
  };

  const filteredTeachers = teachers.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (t.subject && t.subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="py-4 px-3 animate-fadeIn">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <BookOpen className="text-primary me-2" /> Faculty Directory
          </h2>
          <p className="text-muted mb-0">Manage departmental faculty and subject assignments.</p>
        </div>
        <Button
          className="btn-vibrant rounded-pill px-4 py-2 d-flex align-items-center shadow-sm"
          onClick={handleAddTeacher}
        >
          <UserPlus size={18} className="me-2" />
          Add Faculty Member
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
                  placeholder="Find by name, email or subject..."
                  className="border-0 py-2 focus-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={6} className="text-md-end">
              <Button variant="light" className="rounded-pill border shadow-sm px-4 py-2 fw-bold text-muted small">
                <Filter size={16} className="me-2" /> Refine View
              </Button>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover borderless className="align-middle mb-0">
              <thead className="bg-light">
                <tr className="small text-uppercase text-muted fw-bold border-bottom">
                  <th className="py-3 ps-4">ID Reference</th>
                  <th className="py-3">Faculty Profile</th>
                  <th className="py-3">Departmental focus</th>
                  <th className="py-3">Assigned Class</th>
                  <th className="py-3">Operational Status</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <div className="spinner-border text-primary" role="status"></div>
                      <div className="mt-3 text-muted italic">Synchronizing faculty data...</div>
                    </td>
                  </tr>
                ) : filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted italic">
                      No records match your current search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredTeachers.map((teacher) => (
                    <tr key={teacher.id} className="border-bottom border-light">
                      <td className="py-3 ps-4">
                        <span className="badge bg-gradient-primary rounded-pill px-3 py-2 shadow-xs">
                          TCH-{Math.abs(teacher.id)?.toString().padStart(3, '0')}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="fw-bold text-dark">{teacher.name}</div>
                        <div className="text-muted x-small">{teacher.email}</div>
                      </td>
                      <td className="py-3">
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-2">
                            <BookOpen size={14} className="text-primary" />
                          </div>
                          <span className="small fw-bold text-dark">{teacher.subject || 'General'}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <Badge bg="info" className="bg-opacity-10 text-info border border-info border-opacity-25 rounded-pill px-3 py-2">
                          {teacher.className || 'General'}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <div className="d-flex align-items-center">
                          <div className={`rounded-circle me-2 ${teacher.status === 'Active' ? 'bg-success' : 'bg-secondary'}`} style={{ width: '8px', height: '8px' }}></div>
                          <span className="small fw-semibold">{teacher.status || 'Active'}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center">
                        <div className="d-flex justify-content-center gap-2">
                          <Button
                            variant="light"
                            size="sm"
                            className="rounded-circle p-2 text-primary border shadow-sm hover-bg-primary hover-white transition-all"
                            onClick={() => handleEditTeacher(teacher)}
                          >
                            <Edit size={16} />
                          </Button>
                          <Button
                            variant="light"
                            size="sm"
                            className="rounded-circle p-2 text-danger border shadow-sm hover-bg-danger hover-white transition-all"
                            onClick={() => handleDeleteTeacher(teacher.id)}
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

      <TeacherForm
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSubmit={handleFormSubmit}
        teacher={currentTeacher}
      />
    </div>
  );
};

export default ManageTeachers;
