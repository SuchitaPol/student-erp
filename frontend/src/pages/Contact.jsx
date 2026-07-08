import React from 'react';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';

const Contact = () => {
  return (
    <Container className="py-5">
      <h1 className="display-4 fw-bold text-primary mb-4">Contact Us</h1>
      <p className="lead text-muted mb-5">
        Have questions? We're here to help. Send us a message and we'll get back to you as soon as possible.
      </p>
      
      <Row>
        <Col md={6}>
          <Form className="shadow p-4 rounded bg-white">
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Your message here..." />
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100 rounded-pill fw-bold">
              Send Message
            </Button>
          </Form>
        </Col>
        <Col md={6} className="ps-md-5 mt-5 mt-md-0">
          <h3 className="fw-bold">Contact Information</h3>
          <p className="text-muted mt-4">
            <strong>Address:</strong> 123 Education Lane, Tech City, 56789
          </p>
          <p className="text-muted">
            <strong>Email:</strong> support@studenterp.com
          </p>
          <p className="text-muted">
            <strong>Phone:</strong> +1 (234) 567-890
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
