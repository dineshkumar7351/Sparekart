import { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import Meta from '../components/Meta';
import Message from '../components/Message';

const ContactScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setShowSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
    }}>
      <Meta title="Contact Us - SpareParts Pro" />
      
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4rem 0',
        marginBottom: '3rem'
      }}>
        <Container>
          <Row className="text-center">
            <Col>
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '900',
                marginBottom: '1rem',
                textShadow: '0 4px 8px rgba(0,0,0,0.3)'
              }}>
                Contact Us
              </h1>
              <p style={{
                fontSize: '1.3rem',
                opacity: 0.9,
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Get in touch with our team. We're here to help with all your spare parts needs.
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {showSuccess && (
          <Message variant="success">
            Thank you for your message! We'll get back to you within 24 hours.
          </Message>
        )}

        <Row>
          {/* Contact Form */}
          <Col lg={8} className="mb-5">
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              padding: '2rem'
            }}>
              <h3 style={{
                fontWeight: '700',
                marginBottom: '2rem',
                color: '#1f2937'
              }}>
                Send us a Message
              </h3>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label style={{ fontWeight: '600', color: '#374151' }}>Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{
                          border: '2px solid #e5e7eb',
                          borderRadius: '12px',
                          padding: '12px 16px',
                          fontSize: '16px',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label style={{ fontWeight: '600', color: '#374151' }}>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{
                          border: '2px solid #e5e7eb',
                          borderRadius: '12px',
                          padding: '12px 16px',
                          fontSize: '16px',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label style={{ fontWeight: '600', color: '#374151' }}>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontSize: '16px',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontWeight: '600', color: '#374151' }}>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    style={{
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontSize: '16px',
                      transition: 'all 0.3s ease',
                      resize: 'vertical'
                    }}
                  />
                </Form.Group>
                <Button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '14px 28px',
                    fontSize: '16px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                  }}
                >
                  Send Message
                </Button>
              </Form>
            </Card>
          </Col>

          {/* Contact Information */}
          <Col lg={4}>
            <div style={{ position: 'sticky', top: '2rem' }}>
              <Card style={{
                border: 'none',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                color: 'white',
                padding: '2rem',
                marginBottom: '2rem'
              }}>
                <h4 style={{
                  fontWeight: '700',
                  marginBottom: '2rem',
                  color: 'white'
                }}>
                  Contact Information
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FaPhone style={{ fontSize: '1.2rem' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Phone</div>
                      <div style={{ opacity: 0.8 }}>+91 98765 43210</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FaEnvelope style={{ fontSize: '1.2rem' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Email</div>
                      <div style={{ opacity: 0.8 }}>info@sparepartspro.com</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FaMapMarkerAlt style={{ fontSize: '1.2rem' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Address</div>
                      <div style={{ opacity: 0.8, lineHeight: '1.5' }}>
                        123 Industrial Avenue<br />
                        Manufacturing District<br />
                        Mumbai, Maharashtra 400001
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FaClock style={{ fontSize: '1.2rem' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Business Hours</div>
                      <div style={{ opacity: 0.8, lineHeight: '1.5' }}>
                        Mon - Fri: 9:00 AM - 6:00 PM<br />
                        Saturday: 9:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              
              <Card style={{
                border: 'none',
                borderRadius: '20px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                padding: '2rem',
                textAlign: 'center'
              }}>
                <h5 style={{
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  color: '#1f2937'
                }}>
                  Follow Us
                </h5>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                  {[
                    { icon: FaFacebookF, color: '#1877f2' },
                    { icon: FaTwitter, color: '#1da1f2' },
                    { icon: FaLinkedinIn, color: '#0077b5' }
                  ].map((social, index) => (
                    <div
                      key={index}
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: social.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <social.icon style={{ fontSize: '1.2rem' }} />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ContactScreen;