import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col, Container, Card, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader';
import { useLoginMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { toast } from 'react-toastify';
import { 
  MdAdminPanelSettings, 
  MdLock, 
  MdPerson,
  MdVisibility,
  MdVisibilityOff 
} from 'react-icons/md';
import { FaShieldAlt, FaKey } from 'react-icons/fa';

const AdminLoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/admin/dashboard';

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      navigate(redirect);
    } else if (userInfo && !userInfo.isAdmin) {
      toast.error('Access denied. Admin privileges required.');
      navigate('/');
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      
      // Check if user is admin
      if (!res.isAdmin) {
        toast.error('Access denied. This login is for administrators only.');
        return;
      }
      
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
      toast.success(`Welcome back, Admin ${res.name}!`);
    } catch (err) {
      toast.error(err?.data?.message || err.error || 'Invalid admin credentials');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5} xl={4}>
            <Card style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              {/* Header Section */}
              <div style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                padding: '2rem',
                textAlign: 'center',
                color: 'white'
              }}>
                <div style={{ marginBottom: '1rem' }}>
                  <MdAdminPanelSettings size={60} style={{ 
                    background: 'rgba(255,255,255,0.2)', 
                    padding: '10px', 
                    borderRadius: '50%' 
                  }} />
                </div>
                <h2 style={{ margin: '0', fontWeight: '700' }}>Admin Portal</h2>
                <p style={{ margin: '0.5rem 0 0 0', opacity: '0.9' }}>
                  Secure Administrative Access
                </p>
              </div>

              <Card.Body style={{ padding: '2rem' }}>
                {/* Security Notice */}
                <Alert variant="info" style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  color: 'white',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <FaShieldAlt />
                  <small>This area is restricted to authorized administrators only</small>
                </Alert>

                <Form onSubmit={submitHandler}>
                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label style={{ 
                      fontWeight: '600', 
                      color: '#374151',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <MdPerson style={{ color: '#6366f1' }} />
                      Admin Email
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter your admin email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{
                        borderRadius: '12px',
                        border: '2px solid #e5e7eb',
                        padding: '0.75rem 1rem',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: 'rgba(255,255,255,0.8)'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#6366f1';
                        e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="password">
                    <Form.Label style={{ 
                      fontWeight: '600', 
                      color: '#374151',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <MdLock style={{ color: '#6366f1' }} />
                      Admin Password
                    </Form.Label>
                    <div style={{ position: 'relative' }}>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                          borderRadius: '12px',
                          border: '2px solid #e5e7eb',
                          padding: '0.75rem 3rem 0.75rem 1rem',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease',
                          background: 'rgba(255,255,255,0.8)'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#6366f1';
                          e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '1rem',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: '#6b7280',
                          cursor: 'pointer'
                        }}
                      >
                        {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                      </button>
                    </div>
                  </Form.Group>

                  <Button
                    disabled={isLoading}
                    type="submit"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '0.75rem 1rem',
                      fontSize: '1rem',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 10px 20px rgba(99, 102, 241, 0.3)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    {isLoading ? (
                      <>
                        <Loader />
                        Authenticating...
                      </>
                    ) : (
                      <>
                        <FaKey />
                        Secure Login
                      </>
                    )}
                  </Button>
                </Form>

                {/* Footer Links */}
                <div style={{ 
                  marginTop: '2rem', 
                  textAlign: 'center',
                  borderTop: '1px solid #e5e7eb',
                  paddingTop: '1rem'
                }}>
                  <Row>
                    <Col>
                      <Link 
                        to="/" 
                        style={{ 
                          color: '#6366f1', 
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem'
                        }}
                        onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
                        onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                      >
                        ← Back to Store
                      </Link>
                    </Col>
                    <Col>
                      <Link 
                        to="/login" 
                        style={{ 
                          color: '#6366f1', 
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem'
                        }}
                        onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
                        onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                      >
                        Customer Login →
                      </Link>
                    </Col>
                  </Row>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminLoginScreen;