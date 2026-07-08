import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Table, Badge, Modal, Alert, InputGroup } from 'react-bootstrap';
import {
  ClipboardList,
  Plus,
  Edit,
  Trash2,
  Search,
  Calendar,
  User,
  FileText,
  Save,
  X
} from 'lucide-react';

const CounselingNotesPage = () => {
  const counselorName = localStorage.getItem('userName') || 'Head Counselor';
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    title: '',
    description: ''
  });

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/counseling-notes');
      if (response.ok) {
        setNotes(await response.json());
      }
    } catch (err) {
      setError('Failed to load notes. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOpenModal = (note = null) => {
    if (note) {
      setEditingNote(note);
      setFormData({
        studentName: note.studentName,
        studentId: note.studentId,
        title: note.title,
        description: note.description
      });
    } else {
      setEditingNote(null);
      setFormData({ studentName: '', studentId: '', title: '', description: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingNote
      ? `http://localhost:8080/api/counseling-notes/${editingNote.id}`
      : 'http://localhost:8080/api/counseling-notes';

    const payload = {
      ...formData,
      counselorName: counselorName,
      date: editingNote ? editingNote.date : new Date().toISOString()
    };

    try {
      const response = await fetch(url, {
        method: editingNote ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setSuccess(`Note ${editingNote ? 'updated' : 'saved'} successfully!`);
        setShowModal(false);
        fetchNotes();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError('Operation failed. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/counseling-notes/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          setSuccess('Note deleted successfully.');
          fetchNotes();
          setTimeout(() => setSuccess(''), 3000);
        }
      } catch (err) {
        setError('Delete failed.');
      }
    }
  };

  const filteredNotes = notes.filter(n =>
    n.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-4 px-3 animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Counseling Notes</h2>
          <p className="text-muted mb-0">Record and manage student counseling sessions.</p>
        </div>
        <Button variant="primary" className="rounded-pill px-4 py-2 d-flex align-items-center shadow-sm" onClick={() => handleOpenModal()}>
          <Plus size={18} className="me-2" />
          Add New Note
        </Button>
      </div>

      {success && <Alert variant="success" className="rounded-4 border-0 shadow-sm mb-4">{success}</Alert>}
      {error && <Alert variant="danger" className="rounded-4 border-0 shadow-sm mb-4">{error}</Alert>}

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <Card.Header className="bg-white border-0 p-4 pb-0">
          <div className="d-flex align-items-center bg-light rounded-pill px-3 py-2 border" style={{ maxWidth: '400px' }}>
            <Search size={18} className="text-muted me-2" />
            <Form.Control
              type="text"
              placeholder="Search by student, ID or title..."
              className="bg-transparent border-0 p-0 focus-none shadow-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="align-middle mb-0 mt-3">
              <thead className="bg-light">
                <tr className="small text-uppercase text-muted fw-bold border-0">
                  <th className="py-3 ps-4">Date & Time</th>
                  <th className="py-3">Student Details</th>
                  <th className="py-3">Note Title</th>
                  <th className="py-3">Description Preview</th>
                  <th className="py-3">Counselor</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="text-center py-5 text-muted">Loading counseling records...</td></tr>
                ) : filteredNotes.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-5 text-muted">No counseling notes found.</td></tr>
                ) : (
                  filteredNotes.map(note => (
                    <tr key={note.id} className="border-bottom">
                      <td className="py-3 ps-4">
                        <div className="d-flex align-items-center text-dark">
                          <Calendar size={14} className="me-2 text-primary" />
                          <small className="fw-bold">{new Date(note.date).toLocaleDateString()}</small>
                        </div>
                        <small className="text-muted d-block ms-4">{new Date(note.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
                      </td>
                      <td className="py-3">
                        <div className="fw-bold text-dark">{note.studentName}</div>
                        <small className="text-muted">ID: {note.studentId}</small>
                      </td>
                      <td className="py-3">
                        <Badge bg="info" className="bg-opacity-10 text-info border-0 rounded-pill px-3 py-2 fw-semibold">
                          {note.title}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted small text-truncate" style={{ maxWidth: '200px' }}>
                        {note.description}
                      </td>
                      <td className="py-3">
                        <div className="d-flex align-items-center small fw-bold text-muted">
                          <User size={14} className="me-1" /> {note.counselorName}
                        </div>
                      </td>
                      <td className="py-3 text-center">
                        <div className="d-flex justify-content-center gap-2">
                          <Button variant="light" size="sm" className="rounded-circle p-2 text-primary border shadow-xs" onClick={() => handleOpenModal(note)}>
                            <Edit size={16} />
                          </Button>
                          <Button variant="light" size="sm" className="rounded-circle p-2 text-danger border shadow-xs" onClick={() => handleDelete(note.id)}>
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

      {/* Note Form Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton className="border-0 p-4 pb-0">
          <Modal.Title className="fw-bold d-flex align-items-center">
            <ClipboardList className="me-2 text-primary" size={24} />
            {editingNote ? 'Edit Counseling Note' : 'Add New Counseling Record'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body className="p-4 pt-4">
            <Row className="g-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted text-uppercase">Student Name</Form.Label>
                  <InputGroup className="rounded-3 border overflow-hidden">
                    <InputGroup.Text className="bg-white border-0"><User size={18} /></InputGroup.Text>
                    <Form.Control
                      name="studentName"
                      required
                      placeholder="e.g., Jane Doe"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      className="border-0 py-2 focus-none"
                    />
                  </InputGroup>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted text-uppercase">Student ID</Form.Label>
                  <InputGroup className="rounded-3 border overflow-hidden">
                    <InputGroup.Text className="bg-white border-0"><FileText size={18} /></InputGroup.Text>
                    <Form.Control
                      name="studentId"
                      required
                      placeholder="e.g., STU-045"
                      value={formData.studentId}
                      onChange={handleInputChange}
                      className="border-0 py-2 focus-none"
                    />
                  </InputGroup>
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted text-uppercase">Note Title</Form.Label>
                  <Form.Control
                    name="title"
                    required
                    placeholder="e.g., Academic Stress Management"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="rounded-3 py-2 border shadow-none"
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted text-uppercase">Counseling Description</Form.Label>
                  <Form.Control
                    name="description"
                    required
                    as="textarea"
                    rows={5}
                    placeholder="Provide details about the counseling session, student's concerns, and recommended actions..."
                    value={formData.description}
                    onChange={handleInputChange}
                    className="rounded-3 p-3 border shadow-none"
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer className="border-0 p-4 pt-0 d-flex justify-content-end gap-2">
            <Button variant="light" onClick={() => setShowModal(false)} className="rounded-pill px-4 border">
              <X size={18} className="me-1" /> Cancel
            </Button>
            <Button variant="primary" type="submit" className="rounded-pill px-4 shadow-sm d-flex align-items-center">
              <Save size={18} className="me-2" /> {editingNote ? 'Update Note' : 'Save Record'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default CounselingNotesPage;
