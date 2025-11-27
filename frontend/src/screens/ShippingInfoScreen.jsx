import { Container, Row, Col, Card, Table } from 'react-bootstrap';
import { FaTruck, FaClock, FaBoxOpen, FaMapMarkerAlt, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';
import Meta from '../components/Meta';

const ShippingInfoScreen = () => {
  const shippingZones = [
    { zone: 'Metro Cities', time: '1-2 Business Days', cost: 'Free above ₹999' },
    { zone: 'Major Cities', time: '2-3 Business Days', cost: 'Free above ₹1499' },
    { zone: 'Other Cities', time: '3-5 Business Days', cost: 'Free above ₹1999' },
    { zone: 'Remote Areas', time: '5-7 Business Days', cost: 'Free above ₹2499' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
    }}>
      <Meta title="Shipping Information - SpareParts Pro" />
      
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
              <FaTruck style={{ fontSize: '4rem', marginBottom: '1rem' }} />
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '900',
                marginBottom: '1rem',
                textShadow: '0 4px 8px rgba(0,0,0,0.3)'
              }}>
                Shipping Information
              </h1>
              <p style={{
                fontSize: '1.3rem',
                opacity: 0.9,
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Fast, reliable delivery across India with real-time tracking
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {/* Shipping Features */}
        <Row className="mb-5">
          {[
            {
              icon: FaTruck,
              title: 'Fast Delivery',
              description: 'Express shipping available to major cities with next-day delivery options.',
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            },
            {
              icon: FaShieldAlt,
              title: 'Secure Packaging',
              description: 'All parts are carefully packaged to prevent damage during transit.',
              gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
            },
            {
              icon: FaCheckCircle,
              title: 'Real-time Tracking',
              description: 'Track your order from dispatch to delivery with live updates.',
              gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
            }
          ].map((feature, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card style={{
                border: 'none',
                borderRadius: '20px',
                padding: '2rem',
                textAlign: 'center',
                background: 'white',
                boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: feature.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  color: 'white'
                }}>
                  <feature.icon style={{ fontSize: '2rem' }} />
                </div>
                <h4 style={{
                  fontWeight: '700',
                  marginBottom: '1rem',
                  color: '#1f2937'
                }}>
                  {feature.title}
                </h4>
                <p style={{
                  color: '#6b7280',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {feature.description}
                </p>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Shipping Zones Table */}
        <Row className="mb-5">
          <Col>
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              <Card.Header style={{
                background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                color: 'white',
                padding: '2rem',
                border: 'none'
              }}>
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  margin: 0,
                  textAlign: 'center'
                }}>
                  Delivery Zones & Timeframes
                </h3>
              </Card.Header>
              <Card.Body style={{ padding: '2rem' }}>
                <Table style={{
                  margin: 0,
                  fontSize: '1.1rem'
                }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                      <th style={{
                        padding: '1rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        border: 'none'
                      }}>Zone</th>
                      <th style={{
                        padding: '1rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        border: 'none'
                      }}>Delivery Time</th>
                      <th style={{
                        padding: '1rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        border: 'none'
                      }}>Free Shipping</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shippingZones.map((zone, index) => (
                      <tr key={index} style={{
                        borderBottom: index < shippingZones.length - 1 ? '1px solid #f3f4f6' : 'none'
                      }}>
                        <td style={{
                          padding: '1rem',
                          fontWeight: '600',
                          color: '#374151',
                          border: 'none'
                        }}>{zone.zone}</td>
                        <td style={{
                          padding: '1rem',
                          color: '#6b7280',
                          border: 'none'
                        }}>{zone.time}</td>
                        <td style={{
                          padding: '1rem',
                          color: '#10b981',
                          fontWeight: '600',
                          border: 'none'
                        }}>{zone.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Shipping Policies */}
        <Row>
          <Col lg={6} className="mb-4">
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              height: '100%'
            }}>
              <Card.Body style={{ padding: '2rem' }}>
                <h4 style={{
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <FaBoxOpen style={{ color: '#667eea' }} />
                  Packaging Guidelines
                </h4>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}>
                  {[
                    'All items are bubble-wrapped for protection',
                    'Fragile items get extra cushioning and marking',
                    'Multiple items are consolidated when possible',
                    'Eco-friendly packaging materials used',
                    'Tamper-evident sealing for security'
                  ].map((item, index) => (
                    <li key={index} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      marginBottom: '1rem',
                      padding: '0.5rem 0'
                    }}>
                      <FaCheckCircle style={{
                        color: '#10b981',
                        fontSize: '1.2rem',
                        marginTop: '0.1rem',
                        flexShrink: 0
                      }} />
                      <span style={{
                        color: '#4b5563',
                        lineHeight: '1.6'
                      }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
          
          <Col lg={6} className="mb-4">
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              height: '100%'
            }}>
              <Card.Body style={{ padding: '2rem' }}>
                <h4 style={{
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <FaClock style={{ color: '#f59e0b' }} />
                  Order Processing
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                    border: '1px solid #bae6fd'
                  }}>
                    <div style={{
                      fontWeight: '600',
                      color: '#0c4a6e',
                      marginBottom: '0.5rem'
                    }}>
                      Order Confirmation: Immediate
                    </div>
                    <div style={{ color: '#0369a1', fontSize: '0.9rem' }}>
                      You'll receive an email confirmation within minutes
                    </div>
                  </div>
                  
                  <div style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                    border: '1px solid #bbf7d0'
                  }}>
                    <div style={{
                      fontWeight: '600',
                      color: '#14532d',
                      marginBottom: '0.5rem'
                    }}>
                      Processing Time: 2-4 Hours
                    </div>
                    <div style={{ color: '#15803d', fontSize: '0.9rem' }}>
                      Orders placed before 3 PM ship same day
                    </div>
                  </div>
                  
                  <div style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
                    border: '1px solid #fed7aa'
                  }}>
                    <div style={{
                      fontWeight: '600',
                      color: '#92400e',
                      marginBottom: '0.5rem'
                    }}>
                      Tracking Available: After Dispatch
                    </div>
                    <div style={{ color: '#d97706', fontSize: '0.9rem' }}>
                      SMS and email updates at every milestone
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ShippingInfoScreen;