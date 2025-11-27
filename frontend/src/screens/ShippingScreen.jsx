import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps';
import { saveShippingAddress } from '../slices/cartSlice';

const ShippingScreen = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(
    shippingAddress.postalCode || ''
  );
  const [country, setCountry] = useState(shippingAddress.country || '');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate('/payment');
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 50%, #ede9fe 100%)',
      padding: '3rem 0'
    }}>
      <FormContainer>
        <CheckoutSteps step1 step2 />
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '3rem',
          marginTop: '2rem',
          boxShadow: '0 12px 40px rgba(99, 102, 241, 0.15)',
          border: '1px solid rgba(99, 102, 241, 0.1)'
        }}>
          <h1 style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '2.2rem',
            fontWeight: '800',
            marginBottom: '2rem'
          }}>Shipping Address 📦</h1>
          
          <Form onSubmit={submitHandler}>
            <Form.Group className='my-3' controlId='address'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Address</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter your street address'
                value={address}
                required
                onChange={(e) => setAddress(e.target.value)}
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

            <Form.Group className='my-3' controlId='city'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>City</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter your city'
                value={city}
                required
                onChange={(e) => setCity(e.target.value)}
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

            <Form.Group className='my-3' controlId='postalCode'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Postal Code</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter postal code'
                value={postalCode}
                required
                onChange={(e) => setPostalCode(e.target.value)}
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

            <Form.Group className='my-3' controlId='country'>
              <Form.Label style={{ fontWeight: '600', color: '#334155', fontSize: '0.95rem' }}>Country</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter your country'
                value={country}
                required
                onChange={(e) => setCountry(e.target.value)}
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
              Continue to Payment
            </Button>
          </Form>
        </div>
      </FormContainer>
    </div>
  );
};

export default ShippingScreen;
