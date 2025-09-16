import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaw, faHandHoldingHeart, faHospital } from '@fortawesome/free-solid-svg-icons';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="hero-content">
              <h1>Pet & Animal Management</h1>
              <p>
                A platform connecting pet owners with NGOs and animal welfare services.
                Report injured animals, schedule pet care services, and more.
              </p>
              <div className="hero-buttons">
                <Link to="/login">
                  <Button variant="primary" size="lg" className="me-3">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="outline-primary" size="lg">
                    Register
                  </Button>
                </Link>
              </div>
            </Col>
            <Col lg={6} className="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80" 
                alt="Pets" 
                className="img-fluid rounded"
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <Container>
          <h2 className="text-center mb-5">Our Services</h2>
          <Row>
            <Col md={4}>
              <Card className="feature-card">
                <div className="feature-icon">
                  <FontAwesomeIcon icon={faHandHoldingHeart} />
                </div>
                <Card.Body>
                  <Card.Title>Animal Rescue</Card.Title>
                  <Card.Text>
                    Found an injured animal? Report it through our platform and nearby NGOs will be notified to provide immediate assistance.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card className="feature-card">
                <div className="feature-icon">
                  <FontAwesomeIcon icon={faPaw} />
                </div>
                <Card.Body>
                  <Card.Title>Pet Grooming</Card.Title>
                  <Card.Text>
                    Schedule professional grooming services for your pet including bathing, haircut, nail trimming, and more.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card className="feature-card">
                <div className="feature-icon">
                  <FontAwesomeIcon icon={faHospital} />
                </div>
                <Card.Body>
                  <Card.Title>Vaccination</Card.Title>
                  <Card.Text>
                    Keep your pet healthy by scheduling timely vaccinations with certified veterinarians through our platform.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* How It Works Section */}
      <div className="how-it-works-section">
        <Container>
          <h2 className="text-center mb-5">How It Works</h2>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Create an Account</h3>
                  <p>Register as a user to request services or as an NGO to provide animal welfare services.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Request Services</h3>
                  <p>Report injured animals or schedule pet care services through your dashboard.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Get Assistance</h3>
                  <p>NGOs will respond to your requests and provide the necessary assistance.</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <footer className="footer">
        <Container>
          <Row>
            <Col md={6}>
              <h3>Pet & Animal Management</h3>
              <p>Connecting pet owners with animal welfare services.</p>
            </Col>
            <Col md={6} className="text-md-end">
              <p>&copy; {new Date().getFullYear()} Pet & Animal Management. All rights reserved.</p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default Home;