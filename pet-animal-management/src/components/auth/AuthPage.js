import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './AuthPage.css';

const AuthPage = () => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [userType, setUserType] = useState('user');
  const navigate = useNavigate();
  
  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  // Register form state
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    // NGO specific fields
    organizationName: '',
    registrationNumber: '',
    address: '',
    phoneNumber: ''
  });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would authenticate with a backend here
    console.log('Login attempt:', { userType, ...loginData });
    
    // Simulate successful login and redirect
    if (userType === 'user') {
      navigate('/user-dashboard');
    } else {
      navigate('/ngo-dashboard');
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would register with a backend here
    console.log('Registration data:', { userType, ...registerData });
    
    // Simulate successful registration and redirect to login
    setIsLoginForm(true);
  };

  const togglePanel = (showRegister) => {
    setIsLoginForm(!showRegister);
  };

  return (
    <Container className="auth-page-container">
      <div className={`auth-container ${isLoginForm ? '' : 'right-panel-active'}`}>
        {/* Login Form */}
        <div className="form-container login-container">
          <Card className="auth-form-card">
            <Card.Body>
              <h2>Login</h2>
              <div className="user-type-toggle">
                <Button 
                  variant={userType === 'user' ? 'primary' : 'outline-primary'}
                  onClick={() => setUserType('user')}
                  className="me-2"
                >
                  User
                </Button>
                <Button 
                  variant={userType === 'ngo' ? 'primary' : 'outline-primary'}
                  onClick={() => setUserType('ngo')}
                >
                  NGO
                </Button>
              </div>
              <Form onSubmit={handleLoginSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control 
                    type="email" 
                    name="email"
                    placeholder="Enter email" 
                    value={loginData.email}
                    onChange={handleLoginChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control 
                    type="password" 
                    name="password"
                    placeholder="Password" 
                    value={loginData.password}
                    onChange={handleLoginChange}
                    required
                  />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100 mt-3">
                  Login
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </div>
        
        {/* Register Form */}
        <div className="form-container register-container">
          <Card className="auth-form-card">
            <Card.Body>
              <h2>Register</h2>
              <div className="user-type-toggle">
                <Button 
                  variant={userType === 'user' ? 'primary' : 'outline-primary'}
                  onClick={() => setUserType('user')}
                  className="me-2"
                >
                  User
                </Button>
                <Button 
                  variant={userType === 'ngo' ? 'primary' : 'outline-primary'}
                  onClick={() => setUserType('ngo')}
                >
                  NGO
                </Button>
              </div>
              <Form onSubmit={handleRegisterSubmit}>
                {userType === 'user' ? (
                  // User Registration Form
                  <>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        name="name"
                        placeholder="Enter your full name" 
                        value={registerData.name}
                        onChange={handleRegisterChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control 
                        type="email" 
                        name="email"
                        placeholder="Enter email" 
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        required
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Password</Form.Label>
                          <Form.Control 
                            type="password" 
                            name="password"
                            placeholder="Password" 
                            value={registerData.password}
                            onChange={handleRegisterChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Confirm Password</Form.Label>
                          <Form.Control 
                            type="password" 
                            name="confirmPassword"
                            placeholder="Confirm Password" 
                            value={registerData.confirmPassword}
                            onChange={handleRegisterChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  </>
                ) : (
                  // NGO Registration Form
                  <>
                    <Form.Group className="mb-3">
                      <Form.Label>Organization Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        name="organizationName"
                        placeholder="Enter organization name" 
                        value={registerData.organizationName}
                        onChange={handleRegisterChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Registration Number</Form.Label>
                      <Form.Control 
                        type="text" 
                        name="registrationNumber"
                        placeholder="Enter NGO registration number" 
                        value={registerData.registrationNumber}
                        onChange={handleRegisterChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control 
                        type="email" 
                        name="email"
                        placeholder="Enter email" 
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        required
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Password</Form.Label>
                          <Form.Control 
                            type="password" 
                            name="password"
                            placeholder="Password" 
                            value={registerData.password}
                            onChange={handleRegisterChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Confirm Password</Form.Label>
                          <Form.Control 
                            type="password" 
                            name="confirmPassword"
                            placeholder="Confirm Password" 
                            value={registerData.confirmPassword}
                            onChange={handleRegisterChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  </>
                )}

                <Button variant="primary" type="submit" className="w-100 mt-3">
                  Register
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </div>
        
        {/* Overlay Container */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Already Registered?</h1>
              <p>Welcome back! Login with your credentials to manage your pet care services.</p>
              <Button variant="light" onClick={() => togglePanel(false)}>Login</Button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>New to Pet Care?</h1>
              <p>Register to access pet services, report injured animals, and connect with animal welfare NGOs!</p>
              <Button variant="light" onClick={() => togglePanel(true)}>Register</Button>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AuthPage;