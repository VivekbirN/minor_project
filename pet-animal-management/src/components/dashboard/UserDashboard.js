import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, Nav, Tab } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaw, faMedkit, faShower, faSyringe, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import 'leaflet/dist/leaflet.css';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [serviceType, setServiceType] = useState('');
  const [mapInitialized, setMapInitialized] = useState(false);
  const mapRef = useRef(null);
  
  // Form states for injured animal help
  const [helpForm, setHelpForm] = useState({
    animalType: '',
    location: '',
    locationCoords: { lat: '', lng: '' },
    description: '',
    contactNumber: '',
    image: null
  });
  
  // Form states for pet services
  const [serviceForm, setServiceForm] = useState({
    petName: '',
    petType: '',
    serviceDate: '',
    serviceTime: '',
    additionalNotes: ''
  });

  const handleHelpFormChange = (e) => {
    const { name, value } = e.target;
    setHelpForm({
      ...helpForm,
      [name]: value
    });
  };
  
  // Function to update location from map
  const updateLocationFromMap = (lat, lng) => {
    const locationString = `Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`;
    setHelpForm({
      ...helpForm,
      location: locationString,
      locationCoords: { lat, lng }
    });
  };
  
  // Initialize map when modal opens
  useEffect(() => {
    if (showHelpModal && !mapInitialized) {
      // Wait for the DOM to be ready
      setTimeout(() => {
        const mapContainer = document.getElementById('map');
        if (mapContainer) {
          // Make updateLocationFromMap available globally for the map script
          window.updateLocationField = updateLocationFromMap;
          
          // Load map CSS
          const linkElement = document.createElement('link');
          linkElement.rel = 'stylesheet';
          linkElement.href = '/map-style.css';
          document.head.appendChild(linkElement);
          
          // Load Leaflet library if not already loaded
          if (typeof window.L === 'undefined') {
            const leafletScript = document.createElement('script');
            leafletScript.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            leafletScript.onload = () => {
              // Initialize map after Leaflet is loaded
              const scriptElement = document.createElement('script');
              scriptElement.src = '/map-script.js';
              scriptElement.async = true;
              scriptElement.onload = () => setMapInitialized(true);
              document.body.appendChild(scriptElement);
            };
            document.body.appendChild(leafletScript);
          } else {
            // Leaflet already loaded, just load the map script
            const scriptElement = document.createElement('script');
            scriptElement.src = '/map-script.js';
            scriptElement.async = true;
            scriptElement.onload = () => setMapInitialized(true);
            document.body.appendChild(scriptElement);
          }
          
          mapRef.current = true;
        }
      }, 500);
    }
  }, [showHelpModal, mapInitialized]);

  const handleServiceFormChange = (e) => {
    const { name, value } = e.target;
    setServiceForm({
      ...serviceForm,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    setHelpForm({
      ...helpForm,
      image: e.target.files[0]
    });
  };

  const handleHelpSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a backend
    console.log('Help request submitted:', helpForm);
    setShowHelpModal(false);
    // Reset form
    setHelpForm({
      animalType: '',
      location: '',
      locationCoords: { lat: '', lng: '' },
      description: '',
      contactNumber: '',
      image: null
    });
    // Show success message (in a real app)
    alert('Your help request has been submitted. An NGO will contact you soon.');
  };

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a backend
    console.log('Service request submitted:', { serviceType, ...serviceForm });
    setShowServiceModal(false);
    // Reset form
    setServiceForm({
      petName: '',
      petType: '',
      serviceDate: '',
      serviceTime: '',
      additionalNotes: ''
    });
    // Show success message (in a real app)
    alert(`Your ${serviceType} service request has been scheduled.`);
  };

  const handleLogout = () => {
    // In a real app, you would clear authentication tokens/cookies here
    navigate('/login');
  };

  const openServiceModal = (type) => {
    setServiceType(type);
    setShowServiceModal(true);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <FontAwesomeIcon icon={faPaw} size="2x" />
          <h3>Pet Care</h3>
        </div>
        <div className="sidebar-menu">
          <Button variant="link" onClick={handleLogout} className="logout-btn">
            <FontAwesomeIcon icon={faSignOutAlt} /> Logout
          </Button>
        </div>
      </div>
      
      <div className="dashboard-main">
        <Container fluid>
          <h2 className="dashboard-welcome">Welcome to Your Dashboard</h2>
          <p className="dashboard-subtitle">What would you like to do today?</p>
          
          <Tab.Container defaultActiveKey="help">
            <Row>
              <Col sm={12}>
                <Nav variant="pills" className="dashboard-nav">
                  <Nav.Item>
                    <Nav.Link eventKey="help">Request Help</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="services">Pet Services</Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
            </Row>
            
            <Row className="mt-4">
              <Col sm={12}>
                <Tab.Content>
                  <Tab.Pane eventKey="help">
                    <Card className="dashboard-card">
                      <Card.Body>
                        <Card.Title>Request Help for Injured Animals</Card.Title>
                        <Card.Text>
                          Found an injured animal? Request immediate assistance from nearby NGOs and animal welfare organizations.
                        </Card.Text>
                        <Button 
                          variant="primary" 
                          onClick={() => setShowHelpModal(true)}
                          className="card-button"
                        >
                          <FontAwesomeIcon icon={faMedkit} className="me-2" />
                          Request Help
                        </Button>
                      </Card.Body>
                    </Card>
                  </Tab.Pane>
                  
                  <Tab.Pane eventKey="services">
                    <Row>
                      <Col md={6}>
                        <Card className="dashboard-card">
                          <Card.Body>
                            <Card.Title>Pet Grooming</Card.Title>
                            <Card.Text>
                              Schedule professional grooming services for your pet including bathing, haircut, nail trimming, and more.
                            </Card.Text>
                            <Button 
                              variant="primary" 
                              onClick={() => openServiceModal('Grooming')}
                              className="card-button"
                            >
                              <FontAwesomeIcon icon={faShower} className="me-2" />
                              Book Grooming
                            </Button>
                          </Card.Body>
                        </Card>
                      </Col>
                      
                      <Col md={6}>
                        <Card className="dashboard-card">
                          <Card.Body>
                            <Card.Title>Vaccination</Card.Title>
                            <Card.Text>
                              Keep your pet healthy by scheduling timely vaccinations with certified veterinarians.
                            </Card.Text>
                            <Button 
                              variant="primary" 
                              onClick={() => openServiceModal('Vaccination')}
                              className="card-button"
                            >
                              <FontAwesomeIcon icon={faSyringe} className="me-2" />
                              Book Vaccination
                            </Button>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  </Tab.Pane>
                </Tab.Content>
              </Col>
            </Row>
          </Tab.Container>
        </Container>
      </div>
      
      {/* Modal for Injured Animal Help */}
      <Modal show={showHelpModal} onHide={() => setShowHelpModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Request Help for Injured Animal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleHelpSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Animal Type</Form.Label>
              <Form.Control 
                as="select" 
                name="animalType" 
                value={helpForm.animalType}
                onChange={handleHelpFormChange}
                required
              >
                <option value="">Select animal type</option>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="other">Other</option>
              </Form.Control>
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <div className="map-container">
                <div id="map" style={{ height: '300px', width: '100%', borderRadius: '8px' }}></div>
                <div className="location-display">
                  {helpForm.location ? helpForm.location : 'Click on map or allow location access to set your position'}
                </div>
                <Form.Control 
                  type="hidden" 
                  name="location" 
                  value={helpForm.location}
                  onChange={handleHelpFormChange}
                  required
                />
              </div>
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Description of Injury</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3} 
                name="description" 
                placeholder="Describe the animal's condition" 
                value={helpForm.description}
                onChange={handleHelpFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Your Contact Number</Form.Label>
              <Form.Control 
                type="tel" 
                name="contactNumber" 
                placeholder="Enter your phone number" 
                value={helpForm.contactNumber}
                onChange={handleHelpFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Upload Image (if available)</Form.Label>
              <Form.Control 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange}
              />
              <Form.Text className="text-muted">
                An image can help NGOs better prepare for the rescue.
              </Form.Text>
            </Form.Group>
            
            <div className="d-grid gap-2">
              <Button variant="primary" type="submit">
                Submit Request
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
      
      {/* Modal for Pet Services */}
      <Modal show={showServiceModal} onHide={() => setShowServiceModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Book {serviceType} Service</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleServiceSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Pet Name</Form.Label>
              <Form.Control 
                type="text" 
                name="petName" 
                placeholder="Enter your pet's name" 
                value={serviceForm.petName}
                onChange={handleServiceFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Pet Type</Form.Label>
              <Form.Control 
                as="select" 
                name="petType" 
                value={serviceForm.petType}
                onChange={handleServiceFormChange}
                required
              >
                <option value="">Select pet type</option>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="other">Other</option>
              </Form.Control>
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Preferred Date</Form.Label>
              <Form.Control 
                type="date" 
                name="serviceDate" 
                value={serviceForm.serviceDate}
                onChange={handleServiceFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Preferred Time</Form.Label>
              <Form.Control 
                type="time" 
                name="serviceTime" 
                value={serviceForm.serviceTime}
                onChange={handleServiceFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Additional Notes</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3} 
                name="additionalNotes" 
                placeholder="Any specific requirements or information" 
                value={serviceForm.additionalNotes}
                onChange={handleServiceFormChange}
              />
            </Form.Group>
            
            <div className="d-grid gap-2">
              <Button variant="primary" type="submit">
                Book Appointment
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default UserDashboard;