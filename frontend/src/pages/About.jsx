import React from 'react';
import { Container } from 'react-bootstrap';

const About = () => {
  return (
    <Container className="py-5">
      <h1 className="display-4 fw-bold text-primary mb-4">About EduSphere ERP</h1>
      <p className="lead text-muted">
        Our EduSphere ERP system is a comprehensive management solution designed to simplify 
        the complex tasks of educational institutions. Founded in 2026, we aim to provide 
        the best-in-class tools for students, teachers, and administrators.
      </p>
      <p className="text-muted">
        With modules ranging from attendance tracking to performance analytics, our platform 
        ensures that every aspect of the student lifecycle is managed with precision and ease.
      </p>
    </Container>
  );
};

export default About;
