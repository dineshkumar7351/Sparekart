import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaShoppingCart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      color: 'white',
      padding: '4rem 0 1.5rem 0',
      marginTop: '5rem',
      boxShadow: '0 -8px 32px rgba(0, 0, 0, 0.2)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
        pointerEvents: 'none'
      }}></div>
      <Container style={{ position: 'relative', zIndex: 1 }}>
        <Row className="mb-4">
          <Col md={4} className="mb-3">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <FaShoppingCart style={{ fontSize: '2rem', color: '#fbbf24' }} />
              <h5 style={{ color: '#6366f1', fontWeight: '700', margin: 0, fontSize: '1.5rem' }}>
                SpareParts Pro
              </h5>
            </div>
            <p style={{ opacity: '0.85', lineHeight: '1.7', fontSize: '1rem' }}>
              Your trusted partner for quality automotive and industrial spare parts. 
              We provide genuine parts with fast delivery and excellent customer service.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <div style={{
                width: '45px',
                height: '45px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
              }}>
                <FaFacebook style={{ fontSize: '1.3rem' }} />
              </div>
              <div style={{
                width: '45px',
                height: '45px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(20, 184, 166, 0.3)'
              }}>
                <FaTwitter style={{ fontSize: '1.3rem' }} />
              </div>
              <div style={{
                width: '45px',
                height: '45px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
              }}>
                <FaLinkedin style={{ fontSize: '1.3rem' }} />
              </div>
              <div style={{
                width: '45px',
                height: '45px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(236, 72, 153, 0.3)'
              }}>
                <FaInstagram style={{ fontSize: '1.3rem' }} />
              </div>
            </div>
          </Col>
          
          <Col md={4} className="mb-3">
            <h5 style={{ color: '#6366f1', fontWeight: '700', marginBottom: '1.5rem', fontSize: '1.3rem' }}>
              Quick Links
            </h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Shipping Info', path: '/shipping-info' },
                { name: 'Returns & Refunds', path: '/returns-refunds' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '0.75rem' }}>
                  <Link to={link.path} style={{
                    color: 'white',
                    textDecoration: 'none',
                    opacity: '0.85',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    display: 'inline-block'
                  }} onMouseEnter={(e) => {
                    e.target.style.opacity = '1';
                    e.target.style.color = '#6366f1';
                    e.target.style.transform = 'translateX(5px)';
                  }} onMouseLeave={(e) => {
                    e.target.style.opacity = '0.85';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'translateX(0)';
                  }}>
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>
          
          <Col md={4} className="mb-3">
            <h5 style={{ color: '#6366f1', fontWeight: '700', marginBottom: '1.5rem', fontSize: '1.3rem' }}>
              Contact Info
            </h5>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FaPhone style={{ fontSize: '1.1rem' }} />
              </div>
              <span style={{ opacity: '0.9', fontSize: '1rem' }}>+1 (555) 123-4567</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FaEnvelope style={{ fontSize: '1.1rem' }} />
              </div>
              <span style={{ opacity: '0.9', fontSize: '1rem' }}>info@sparepartspro.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <FaMapMarkerAlt style={{ fontSize: '1.1rem' }} />
              </div>
              <span style={{ opacity: '0.9', fontSize: '1rem', lineHeight: '1.6' }}>
                123 Industrial Ave<br />
                Manufacturing District<br />
                City, State 12345
              </span>
            </div>
          </Col>
        </Row>
        
        <hr style={{ borderColor: 'rgba(99, 102, 241, 0.2)', margin: '2.5rem 0 1.5rem 0', borderWidth: '2px' }} />
        
        <Row>
          <Col className='text-center'>
            <p style={{ margin: 0, opacity: '0.8', fontSize: '0.95rem' }}>
              © {currentYear} SpareParts Pro. All rights reserved. | 
              <a href="/privacy" style={{ color: '#6366f1', textDecoration: 'none', marginLeft: '0.5rem', fontWeight: '600' }}>
                Privacy Policy
              </a> | 
              <a href="/terms" style={{ color: '#6366f1', textDecoration: 'none', marginLeft: '0.5rem', fontWeight: '600' }}>
                Terms of Service
              </a>
            </p>
            <p style={{ margin: '0.75rem 0 0 0', opacity: '0.6', fontSize: '0.85rem' }}>
              Made with 💜 for automotive enthusiasts
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
