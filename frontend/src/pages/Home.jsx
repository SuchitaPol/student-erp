import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  ClipboardCheck, 
  TrendingUp, 
  MessageCircle, 
  ShieldCheck,
  ArrowRight,
  Zap,
  Globe,
  Award,
  GraduationCap
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Users size={32} className="text-white" />,
      title: "Student Management",
      description: "Comprehensive tracking of student profiles, enrollments, and academic history.",
      gradient: "bg-gradient-primary"
    },
    {
      icon: <BookOpen size={32} className="text-white" />,
      title: "Course Curriculum",
      description: "Manage courses, subjects, and schedules efficiently across different departments.",
      gradient: "bg-gradient-success"
    },
    {
      icon: <ClipboardCheck size={32} className="text-white" />,
      title: "Attendance Tracking",
      description: "Automated and easy-to-use attendance management for students and teachers.",
      gradient: "bg-gradient-warning"
    },
    {
      icon: <TrendingUp size={32} className="text-white" />,
      title: "Performance Analytics",
      description: "In-depth insights and visual reports on student progress and grading.",
      gradient: "bg-gradient-danger"
    },
    {
      icon: <MessageCircle size={32} className="text-white" />,
      title: "Communication Hub",
      description: "Bridge the gap between teachers, students, and counselors with direct feedback.",
      gradient: "bg-gradient-info"
    },
    {
      icon: <ShieldCheck size={32} className="text-white" />,
      title: "Secure Access",
      description: "Role-based access control ensuring data privacy and system integrity.",
      gradient: "bg-gradient-hero"
    }
  ];

  return (
    <div className="home-page overflow-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-5 position-relative" style={{ 
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        clipPath: 'ellipse(150% 100% at 50% 0%)'
      }}>
        {/* Animated Background Shapes */}
        <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden pointer-events-none">
          <div className="animate-float position-absolute" style={{ top: '10%', left: '5%', opacity: 0.2 }}>
            <Zap size={120} />
          </div>
          <div className="animate-float position-absolute" style={{ bottom: '15%', right: '10%', opacity: 0.2, animationDelay: '2s' }}>
            <Globe size={150} />
          </div>
        </div>

        <Container className="position-relative z-1">
          <Row className="align-items-center">
            <Col lg={6} className="mb-5 mb-lg-0 animate-fadeIn">
              <div className="badge bg-white text-primary px-3 py-2 rounded-pill mb-4 fw-bold shadow-sm">
                🚀 Integrated Learning Solution
              </div>
              <h1 className="display-2 fw-bold mb-4">
                Empower Your <span className="text-warning">Education</span> Journey
              </h1>
              <p className="lead mb-5 opacity-90 fs-4">
                A colorful, intuitive, and high-performance ERP system designed 
                to streamline institution management and boost academic success.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Button as={Link} to="/login" variant="white" size="lg" className="btn-vibrant px-5 rounded-pill fw-bold shadow-lg d-flex align-items-center">
                  Get Started <ArrowRight size={20} className="ms-2" />
                </Button>
                <Button as={Link} to="/about" variant="outline-light" size="lg" className="px-5 rounded-pill fw-bold border-2 glass-morphism">
                  Learn More
                </Button>
              </div>
              <div className="mt-5 d-flex align-items-center gap-4 opacity-75">
                <div className="d-flex align-items-center">
                  <Award size={24} className="me-2" /> <span>ISO Certified</span>
                </div>
                <div className="d-flex align-items-center">
                  <ShieldCheck size={24} className="me-2" /> <span>Secure Data</span>
                </div>
              </div>
            </Col>
            <Col lg={6} className="text-center animate-float">
              <div className="position-relative d-inline-block">
                <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 bg-white opacity-10 rounded-circle blur-3xl shadow-lg" style={{ filter: 'blur(60px)' }}></div>
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Students studying" 
                  className="img-fluid rounded-5 shadow-2xl position-relative z-1 border border-white border-opacity-25"
                  style={{ maxWidth: '90%' }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <Container className="py-5 mt-5">
        <div className="text-center mb-5 animate-fadeIn">
          <h6 className="text-primary fw-bold text-uppercase tracking-widest mb-3">Our Expertise</h6>
          <h2 className="display-4 fw-bold text-dark mb-4">Why Choose Our ERP?</h2>
          <p className="text-muted lead mx-auto" style={{ maxWidth: '700px' }}>
            Transforming institutions with cutting-edge technology and human-centric design.
          </p>
        </div>
        
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col key={index} md={6} lg={4} className="animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
              <Card className="h-100 feature-card shadow-sm p-4 text-center">
                <Card.Body>
                  <div className={`icon-box ${feature.gradient} shadow-lg mb-4 mx-auto`}>
                    {feature.icon}
                  </div>
                  <Card.Title className="fw-bold mb-3 fs-4">{feature.title}</Card.Title>
                  <Card.Text className="text-muted px-2">
                    {feature.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Stats Counter Section (Visual Only) */}
      <section className="bg-dark text-white py-5 mt-5">
        <Container>
          <Row className="text-center g-4">
            <Col md={3}>
              <div className="display-4 fw-bold text-gradient">10k+</div>
              <div className="text-uppercase opacity-50">Students</div>
            </Col>
            <Col md={3}>
              <div className="display-4 fw-bold text-gradient">500+</div>
              <div className="text-uppercase opacity-50">Teachers</div>
            </Col>
            <Col md={3}>
              <div className="display-4 fw-bold text-gradient">100+</div>
              <div className="text-uppercase opacity-50">Courses</div>
            </Col>
            <Col md={3}>
              <div className="display-4 fw-bold text-gradient">99%</div>
              <div className="text-uppercase opacity-50">Satisfaction</div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Modern Call to Action */}
      <section className="py-5 my-5">
        <Container>
          <div className="bg-gradient-primary rounded-5 p-5 text-white shadow-2xl position-relative overflow-hidden">
            <div className="position-absolute top-0 end-0 opacity-10 mt-n5 me-n5">
              <GraduationCap size={300} />
            </div>
            <Row className="align-items-center position-relative z-1">
              <Col lg={8}>
                <h2 className="display-5 fw-bold mb-3 text-white">Ready to modernize your institution?</h2>
                <p className="fs-5 mb-0 opacity-90">
                  Join hundreds of schools already using our system to improve educational outcomes.
                </p>
              </Col>
              <Col lg={4} className="text-lg-end mt-4 mt-lg-0">
                <Button as={Link} to="/register" variant="light" size="lg" className="px-5 rounded-pill fw-bold text-primary shadow-sm py-3">
                  Start Your Journey
                </Button>
              </Col>
            </Row>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
