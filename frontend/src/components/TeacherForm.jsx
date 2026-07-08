import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { Save, User, Mail, Book, Shield, Lock, Layers } from 'lucide-react';

const TeacherForm = ({ show, handleClose, handleSubmit, teacher }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    className: '',
    status: 'Active',
    password: ''
  });
  const [classes, setClasses] = useState([]);

  useEffect(() => {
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
      if (teacher) {
        setFormData({
          name: teacher.name || '',
          email: teacher.email || '',
          subject: teacher.subject || '',
          className: teacher.className || '',
          status: teacher.status || 'Active',
          password: ''
        });
      } else {
        setFormData({
          name: '',
          email: '',
          subject: '',
          className: '',
          status: 'Active',
          password: ''
        });
      }
    }
  }, [teacher, show]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg" className="rounded-4">
      <Modal.Header closeButton className="border-0 p-4">
        <Modal.Title className="fw-bold">
          {teacher ? 'Edit Teacher Details' : 'Add New Teacher'}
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
                    placeholder="teacher@example.com"
                    required
                    className="border-0 py-2 focus-none"
                  />
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">Primary Subject</Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><Book size={18} className="text-muted" /></span>
                  <Form.Select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="border-0 py-2 focus-none"
                  >
                    <option value="">Select subject</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="History">History</option>
                    <option value="Literature">Literature</option>
                  </Form.Select>
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">Assigned Class</Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><Layers size={18} className="text-muted" /></span>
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
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold text-muted text-uppercase">
                  {teacher ? 'Change Password (optional)' : 'Account Password'}
                </Form.Label>
                <div className="input-group rounded-3 border overflow-hidden">
                  <span className="input-group-text bg-white border-0"><Lock size={18} className="text-muted" /></span>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required={!teacher}
                    className="border-0 py-2 focus-none"
                  />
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
              {teacher ? 'Update Teacher' : 'Save Teacher'}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default TeacherForm;
