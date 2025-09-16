import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Table, Modal, Form } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaw, faHandHoldingHeart, faCheckCircle, faTimesCircle, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const NGODashboard = () => {
  const navigate = useNavigate();
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState('');
  
  // Mock data for help requests
  const [helpRequests, setHelpRequests] = useState([
    {
      id: 1,
      animalType: 'Dog',
      location: '123 Park Street, City',
      description: 'Found a dog with injured leg near the park',
      contactNumber: '9876543210',
      status: 'pending',
      date: '2023-06-15',
      time: '14:30'
    },
    {
      id: 2,
      animalType: 'Cat',
      location: '45 Main Road, Town',
      description: 'Cat stuck in drainage pipe, needs immediate help',
      contactNumber: '8765432109',
      status: 'in-progress',
      date: '2023-06-16',
      time: '10:15'
    },
    {
      id: 3,
      animalType: 'Bird',
      location: 'Green Park, City Center',
      description: 'Bird with broken wing, unable to fly',
      contactNumber: '7654321098',
      status: 'completed',
      date: '2023-06-14',
      time: '09:45'
    }
  ]);

  const handleLogout = () => {
    // In a real app, you would clear authentication tokens/cookies here
    navigate('/login');
  };

  const viewRequestDetails = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const updateRequestStatus = (e) => {
    e.preventDefault();
    // In a real app, you would update the status in the backend
    const updatedRequests = helpRequests.map(req => 
      req.id === selectedRequest.id ? { ...req, status: statusUpdate } : req
    );
    
    setHelpRequests(updatedRequests);
    setShowDetailsModal(false);
    
    // Show success message (in a real app)
    alert(`Request status updated to ${statusUpdate}`);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <Badge bg="warning">Pending</Badge>;
      case 'in-progress':
        return <Badge bg="info">In Progress</Badge>;
      case 'completed':
        return <Badge bg="success">Completed</Badge>;
      case 'cancelled':
        return <Badge bg="danger">Cancelled</Badge>;
      default:
        return <Badge bg="secondary">Unknown</Badge>;
    }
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
          <h2 className="dashboard-welcome">NGO Dashboard</h2>
          <p className="dashboard-subtitle">Manage animal rescue requests and services</p>
          
          <Row className="mb-4">
            <Col md={4}>
              <Card className="dashboard-stat-card">
                <Card.Body>
                  <div className="stat-icon">
                    <FontAwesomeIcon icon={faHandHoldingHeart} />
                  </div>
                  <div className="stat-content">
                    <h3>{helpRequests.filter(req => req.status === 'pending').length}</h3>
                    <p>Pending Requests</p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card className="dashboard-stat-card">
                <Card.Body>
                  <div className="stat-icon">
                    <FontAwesomeIcon icon={faCheckCircle} />
                  </div>
                  <div className="stat-content">
                    <h3>{helpRequests.filter(req => req.status === 'in-progress').length}</h3>
                    <p>In Progress</p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card className="dashboard-stat-card">
                <Card.Body>
                  <div className="stat-icon">
                    <FontAwesomeIcon icon={faTimesCircle} />
                  </div>
                  <div className="stat-content">
                    <h3>{helpRequests.filter(req => req.status === 'completed').length}</h3>
                    <p>Completed</p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title>Animal Rescue Requests</Card.Title>
              
              <Table responsive className="mt-3">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>Animal</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {helpRequests.map(request => (
                    <tr key={request.id}>
                      <td>#{request.id}</td>
                      <td>{request.date}<br/><small>{request.time}</small></td>
                      <td>{request.animalType}</td>
                      <td>{request.location}</td>
                      <td>{getStatusBadge(request.status)}</td>
                      <td>
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => viewRequestDetails(request)}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Container>
      </div>
      
      {/* Modal for Request Details */}
      <Modal show={showDetailsModal} onHide={() => setShowDetailsModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Request Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRequest && (
            <>
              <p><strong>Request ID:</strong> #{selectedRequest.id}</p>
              <p><strong>Date & Time:</strong> {selectedRequest.date} at {selectedRequest.time}</p>
              <p><strong>Animal Type:</strong> {selectedRequest.animalType}</p>
              <p><strong>Location:</strong> {selectedRequest.location}</p>
              <p><strong>Description:</strong> {selectedRequest.description}</p>
              <p><strong>Contact Number:</strong> {selectedRequest.contactNumber}</p>
              <p><strong>Current Status:</strong> {getStatusBadge(selectedRequest.status)}</p>
              
              <Form onSubmit={updateRequestStatus}>
                <Form.Group className="mb-3">
                  <Form.Label>Update Status</Form.Label>
                  <Form.Control 
                    as="select" 
                    value={statusUpdate} 
                    onChange={(e) => setStatusUpdate(e.target.value)}
                    required
                  >
                    <option value="">Select new status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </Form.Control>
                </Form.Group>
                
                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit">
                    Update Status
                  </Button>
                </div>
              </Form>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default NGODashboard;