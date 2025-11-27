import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaShoppingCart, FaUsers, FaAward, FaGlobe, FaHandshake, FaShieldAlt } from 'react-icons/fa';
import Meta from '../components/Meta';

const AboutScreen = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
    }}>
      <Meta title="About Us - SpareParts Pro" />
      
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
                About SpareParts Pro
              </h1>
              <p style={{
                fontSize: '1.3rem',
                opacity: 0.9,
                maxWidth: '800px',
                margin: '0 auto'
              }}>
                Your trusted partner for premium automotive and industrial spare parts since 2010
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {/* Company Story */}
        <Row className="mb-5">
          <Col lg={6}>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              height: '100%'
            }}>
              <h2 style={{
                color: '#1f2937',
                fontWeight: '700',
                marginBottom: '2rem'
              }}>
                Our Story
              </h2>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: '#4b5563',
                marginBottom: '1.5rem'
              }}>
                Founded in 2010, SpareParts Pro began as a small family business with a simple mission: 
                to provide high-quality, genuine spare parts to automotive enthusiasts and professionals alike.
              </p>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: '#4b5563',
                marginBottom: '1.5rem'
              }}>
                Over the years, we've grown into one of India's leading spare parts distributors, 
                serving thousands of customers with our commitment to quality, authenticity, and exceptional service.
              </p>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: '#4b5563'
              }}>
                Today, we continue to expand our catalog while maintaining the personal touch and 
                attention to detail that our customers have come to expect.
              </p>
            </div>
          </Col>
          <Col lg={6}>
            <div style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: '20px',
              padding: '3rem',
              color: 'white',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <h3 style={{
                fontWeight: '700',
                marginBottom: '2rem',
                fontSize: '2rem'
              }}>
                Why Choose Us?
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { icon: FaAward, text: '15+ years of industry experience' },
                  { icon: FaShieldAlt, text: '100% genuine parts guarantee' },
                  { icon: FaUsers, text: '50,000+ satisfied customers' },
                  { icon: FaGlobe, text: 'Pan-India delivery network' }
                ].map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <item.icon style={{ fontSize: '1.5rem', color: '#a7f3d0' }} />
                    <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>

        {/* Values Section */}
        <Row className="mb-5">
          <Col>
            <h2 style={{
              textAlign: 'center',
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '3rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Our Core Values
            </h2>
            <Row>
              {[
                {
                  icon: FaShieldAlt,
                  title: 'Quality Assurance',
                  description: 'Every part is thoroughly tested and verified for authenticity and performance.',
                  gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                },
                {
                  icon: FaHandshake,
                  title: 'Customer Trust',
                  description: 'Building long-lasting relationships through transparency and reliability.',
                  gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                },
                {
                  icon: FaGlobe,
                  title: 'Global Standards',
                  description: 'Meeting international quality standards in all our products and services.',
                  gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
                }
              ].map((value, index) => (
                <Col md={4} key={index} className="mb-4">
                  <Card style={{
                    border: 'none',
                    borderRadius: '20px',
                    padding: '2rem',
                    textAlign: 'center',
                    background: 'white',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                    transition: 'all 0.3s ease',
                    height: '100%'
                  }}>
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      background: value.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.5rem',
                      color: 'white'
                    }}>
                      <value.icon style={{ fontSize: '2rem' }} />
                    </div>
                    <h4 style={{
                      fontWeight: '700',
                      marginBottom: '1rem',
                      color: '#1f2937'
                    }}>
                      {value.title}
                    </h4>
                    <p style={{
                      color: '#6b7280',
                      lineHeight: '1.6',
                      margin: 0
                    }}>
                      {value.description}
                    </p>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {/* Team Section */}
        <Row className="mb-5">
          <Col>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '2rem',
                color: '#1f2937'
              }}>
                Our Commitment
              </h3>
              <p style={{
                fontSize: '1.2rem',
                lineHeight: '1.8',
                color: '#4b5563',
                maxWidth: '800px',
                margin: '0 auto 2rem'
              }}>
                At SpareParts Pro, we're more than just a parts supplier. We're automotive enthusiasts 
                who understand the importance of quality components in keeping vehicles running smoothly. 
                Our expert team is dedicated to helping you find the exact parts you need, when you need them.
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '3rem',
                flexWrap: 'wrap',
                marginTop: '2rem'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    50K+
                  </div>
                  <div style={{ color: '#6b7280', fontWeight: '600' }}>Happy Customers</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    10K+
                  </div>
                  <div style={{ color: '#6b7280', fontWeight: '600' }}>Parts Available</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    15+
                  </div>
                  <div style={{ color: '#6b7280', fontWeight: '600' }}>Years Experience</div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutScreen;