import { useState, useEffect } from 'react';
import { Form, Button, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentScreen = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [navigate, shippingAddress]);

  const [paymentMethod, setPaymentMethod] = useState('Razorpay');

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 50%, #ede9fe 100%)',
      padding: '3rem 0'
    }}>
      <FormContainer>
        <CheckoutSteps step1 step2 step3 />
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
          }}>Payment Method 💳</h1>
          
          <Form onSubmit={submitHandler}>
            <Form.Group>
              <Form.Label as='legend' style={{ fontWeight: '600', color: '#334155', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                Select Payment Method
              </Form.Label>
              <Col>
                <div style={{
                  padding: '1.25rem',
                  borderRadius: '12px',
                  border: '2px solid #6366f1',
                  background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
                  marginBottom: '1rem',
                  transition: 'all 0.3s ease'
                }}>
                  <Form.Check
                    className='my-2'
                    type='radio'
                    label='Razorpay (UPI, Cards, NetBanking) 🔥'
                    id='Razorpay'
                    name='paymentMethod'
                    value='Razorpay'
                    checked
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ fontSize: '1.05rem', fontWeight: '600' }}
                  ></Form.Check>
                </div>
                <div style={{
                  padding: '1.25rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  background: '#f9fafb',
                  transition: 'all 0.3s ease'
                }}>
                  <Form.Check
                    className='my-2'
                    type='radio'
                    label='Cash on Delivery 📦'
                    id='COD'
                    name='paymentMethod'
                    value='COD'
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ fontSize: '1.05rem', fontWeight: '600' }}
                  ></Form.Check>
                </div>
              </Col>
            </Form.Group>

            <Button 
              type='submit'
              style={{
                width: '100%',
                padding: '1rem',
                marginTop: '2rem',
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
              Continue to Review Order
            </Button>
          </Form>
        </div>
      </FormContainer>
    </div>
  );
};

export default PaymentScreen;
