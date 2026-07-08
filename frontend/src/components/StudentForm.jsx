import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { Save, User, Mail, BookOpen, Shield, Lock } from 'lucide-react';

const StudentForm = ({ show, handleClose, handleSubmit, student }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    className: '',
    status: 'Active'
  });
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    // Fetch classes for dropdown
    const fetchClasses = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/classes');
        if (response.ok) {
          const data = await response.json();
          setClasses(data);
        }
      } catch (err) {
        console.error('Error fetching classes:', err);
      }
    };

    if (show) {
      fetchClasses();
      if (student) {
        setFormData({
          name: student.name || '',
          email: student.email || '',
          className: student.className || '',
          status: student.status || 'Active'
        });
      } else {
        setFormData({
          name: '',
          email: '',
          className: '',
          status: 'Active'
        });
      }
    }
  }, [student, show]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Provide a default password since we removed the field from UI
    const submissionData = { ...formData };
    if (!student) {
      submissionData.password = 'student123'; // Default password for new students
    }
    handleSubmit(submissionData);
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg" className="rounded-4">
      <Modal.Header closeButton className="border-0 p-4">
        <Modal.Title className="fw-bold">
          {student ? 'Edit Student Details' : 'Add New Student'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-4 pt-0">
        <Form onSubmit={onSubmit}>
          <Row className="g-4">
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">Full Name</Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><User size={18} className="text-muted" /></span>
                  <Form.Control
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                    className="border-0 py-2 focus-none"
                  />
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">Email Address</Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><Mail size={18} className="text-muted" /></span>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    required
                    className="border-0 py-2 focus-none"
                  />
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">Assign Class</Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><BookOpen size={18} className="text-muted" /></span>
                  <Form.Select
                    name="className"
                    value={formData.className}
                    onChange={handleChange}
                    required
                    className="border-0 py-2 focus-none"
                  >
                    <option value="">Select a class</option>
                    {classes.map(cls => (
                      <option key={cls.id} value={cls.name}>{cls.name}</option>
                    ))}
                  </Form.Select>
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">Account Status</Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><Shield size={18} className="text-muted" /></span>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="border-0 py-2 focus-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </Form.Select>
                </div>
              </Form.Group>
            </Col>
          </Row>

          <div className="d-flex justify-content-end gap-2 mt-5">
            <Button variant="light" onClick={handleClose} className="rounded-pill px-4 border">
              Cancel
            </Button>
            <Button variant="primary" type="submit" className="rounded-pill px-4 shadow-sm d-flex align-items-center">
              <Save size={18} className="me-2" />
              {student ? 'Update Student' : 'Save Student'}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default StudentForm;
