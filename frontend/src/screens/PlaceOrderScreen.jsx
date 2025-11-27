import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Button, Row, Col, ListGroup, Image, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Message from '../components/Message';
import CheckoutSteps from '../components/CheckoutSteps';
import Loader from '../components/Loader';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const dispatch = useDispatch();
  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 50%, #ede9fe 100%)',
      padding: '3rem 0'
    }}>
      <div className="container">
        <CheckoutSteps step1 step2 step3 step4 />
        <Row className="mt-4">
          <Col md={8}>
            <ListGroup variant='flush'>
              <ListGroup.Item style={{
                background: 'white',
                borderRadius: '16px',
                marginBottom: '1.5rem',
                border: '1px solid rgba(99, 102, 241, 0.1)',
                boxShadow: '0 4px 16px rgba(99, 102, 241, 0.08)',
                padding: '1.5rem'
              }}>
                <h2 style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  marginBottom: '1rem'
                }}>📍 Shipping</h2>
                <p style={{ fontSize: '1rem', color: '#475569', lineHeight: '1.6' }}>
                  <strong style={{ color: '#1e293b' }}>Address: </strong>
                  {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                  {cart.shippingAddress.postalCode},{' '}
                  {cart.shippingAddress.country}
                </p>
              </ListGroup.Item>

              <ListGroup.Item style={{
                background: 'white',
                borderRadius: '16px',
                marginBottom: '1.5rem',
                border: '1px solid rgba(99, 102, 241, 0.1)',
                boxShadow: '0 4px 16px rgba(99, 102, 241, 0.08)',
                padding: '1.5rem'
              }}>
                <h2 style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  marginBottom: '1rem'
                }}>💳 Payment Method</h2>
                <p style={{ fontSize: '1rem', color: '#475569' }}>
                  <strong style={{ color: '#1e293b' }}>Method: </strong>
                  {cart.paymentMethod}
                </p>
              </ListGroup.Item>

              <ListGroup.Item style={{
                background: 'white',
                borderRadius: '16px',
                marginBottom: '1.5rem',
                border: '1px solid rgba(99, 102, 241, 0.1)',
                boxShadow: '0 4px 16px rgba(99, 102, 241, 0.08)',
                padding: '1.5rem'
              }}>
                <h2 style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem'
                }}>🛒 Order Items</h2>
                {cart.cartItems.length === 0 ? (
                  <Message>Your cart is empty</Message>
                ) : (
                  <ListGroup variant='flush'>
                    {cart.cartItems.map((item, index) => (
                      <ListGroup.Item key={index} style={{
                        padding: '1.25rem 0',
                        borderBottom: index === cart.cartItems.length - 1 ? 'none' : '1px solid #f1f5f9'
                      }}>
                        <Row className="align-items-center">
                          <Col md={1}>
                            <Image
                              src={item.image}
                              alt={item.name}
                              fluid
                              style={{
                                borderRadius: '12px',
                                border: '2px solid #e5e7eb'
                              }}
                            />
                          </Col>
                          <Col>
                            <Link to={`/product/${item.product}`} style={{
                              color: '#1e293b',
                              fontWeight: '600',
                              textDecoration: 'none',
                              fontSize: '1rem'
                            }}>
                              {item.name}
                            </Link>
                          </Col>
                          <Col md={4} style={{ color: '#475569', fontWeight: '600' }}>
                            {item.qty} x ₹{item.price} = <span style={{ color: '#6366f1', fontWeight: '700' }}>₹
                            {(item.qty * (item.price * 100)) / 100}</span>
                          </Col>
                        </Row>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </ListGroup.Item>
            </ListGroup>
          </Col>
          <Col md={4}>
            <Card style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              borderRadius: '20px',
              border: 'none',
              boxShadow: '0 12px 40px rgba(99, 102, 241, 0.3)',
              color: 'white'
            }}>
              <ListGroup variant='flush'>
                <ListGroup.Item style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '2rem 1.5rem 1rem 1.5rem'
                }}>
                  <h2 style={{ color: 'white', fontSize: '1.8rem', fontWeight: '800' }}>Order Summary</h2>
                </ListGroup.Item>
                <ListGroup.Item style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                  padding: '1rem 1.5rem'
                }}>
                  <Row style={{ color: 'white', fontSize: '1rem' }}>
                    <Col>Items</Col>
                    <Col style={{ fontWeight: '700', textAlign: 'right' }}>₹{cart.itemsPrice}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                  padding: '1rem 1.5rem'
                }}>
                  <Row style={{ color: 'white', fontSize: '1rem' }}>
                    <Col>Shipping</Col>
                    <Col style={{ fontWeight: '700', textAlign: 'right' }}>₹{cart.shippingPrice}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                  padding: '1rem 1.5rem'
                }}>
                  <Row style={{ color: 'white', fontSize: '1rem' }}>
                    <Col>Tax</Col>
                    <Col style={{ fontWeight: '700', textAlign: 'right' }}>₹{cart.taxPrice}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderTop: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '1.25rem 1.5rem'
                }}>
                  <Row style={{ color: 'white', fontSize: '1.2rem', fontWeight: '800' }}>
                    <Col>Total</Col>
                    <Col style={{ textAlign: 'right' }}>₹{cart.totalPrice}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '0 1.5rem 0.5rem 1.5rem'
                }}>
                  {error && (
                    <Message variant='danger'>{error.data.message}</Message>
                  )}
                </ListGroup.Item>
                <ListGroup.Item style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '1rem 1.5rem 2rem 1.5rem'
                }}>
                  <Button
                    type='button'
                    className='btn-block'
                    disabled={cart.cartItems === 0}
                    onClick={placeOrderHandler}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'white',
                      color: '#6366f1',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: '800',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
                    }}
                  >
                    Place Order 🚀
                  </Button>
                  {isLoading && <div style={{ marginTop: '1rem' }}><Loader /></div>}
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default PlaceOrderScreen;
