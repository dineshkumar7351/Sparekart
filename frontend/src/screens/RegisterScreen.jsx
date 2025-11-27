import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader';
import FormContainer from '../components/FormContainer';

import { useRegisterMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { toast } from 'react-toastify';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [register, { isLoading }] = useRegisterMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
    } else {
      try {
        const res = await register({ name, email, password }).unwrap();
        dispatch(setCredentials({ ...res }));
        navigate(redirect);
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 50%, #ede9fe 100%)',
      padding: '4rem 0'
    }}>
      <FormContainer>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '3rem',
          boxShadow: '0 12px 40px rgba(99, 102, 241, 0.15)',
          border: '1px solid rgba(99, 102, 241, 0.1)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h1 style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '0.75rem'
            }}>Join Us Today! 🚀</h1>
            <p style={{ color: '#64748b', fontSize: '1.05rem' }}>Create your account to get started</p>
          </div>

          <Form onSubmit={submitHandler}>
            <Form.Group className='my-3' controlId='name'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Full Name</Form.Label>
              <Form.Control
                type='name'
                placeholder='Enter your full name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#6366f1';
                  e.target.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }}
              ></Form.Control>
            </Form.Group>

            <Form.Group className='my-3' controlId='email'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Email Address</Form.Label>
              <Form.Control
                type='email'
                placeholder='Enter your email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#6366f1';
                  e.target.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }}
              ></Form.Control>
            </Form.Group>

            <Form.Group className='my-3' controlId='password'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Password</Form.Label>
              <Form.Control
                type='password'
                placeholder='Create a strong password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#6366f1';
                  e.target.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }}
              ></Form.Control>
            </Form.Group>
            
            <Form.Group className='my-3' controlId='confirmPassword'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Confirm Password</Form.Label>
              <Form.Control
                type='password'
                placeholder='Re-enter your password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#6366f1';
                  e.target.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }}
              ></Form.Control>
            </Form.Group>

            <Button 
              disabled={isLoading} 
              type='submit'
              style={{
                width: '100%',
                padding: '1rem',
                marginTop: '1.5rem',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1.05rem',
                fontWeight: '700',
                boxShadow: '0 6px 20px rgba(99, 102, 241, 0.4)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 6px 20px rgba(99, 102, 241, 0.4)';
              }}
            >
              Create Account
            </Button>

            {isLoading && <div style={{ marginTop: '1.5rem' }}><Loader /></div>}
          </Form>

          <Row className='py-4' style={{ marginTop: '1rem' }}>
            <Col style={{ textAlign: 'center' }}>
              <span style={{ color: '#64748b', fontSize: '0.95rem' }}>Already have an account? </span>
              <Link 
                to={redirect ? `/login?redirect=${redirect}` : '/login'}
                style={{
                  color: '#6366f1',
                  fontWeight: '700',
                  textDecoration: 'none'
                }}
              >
                Sign in instead
              </Link>
            </Col>
          </Row>
        </div>
      </FormContainer>
    </div>
  );
};

export default RegisterScreen;
