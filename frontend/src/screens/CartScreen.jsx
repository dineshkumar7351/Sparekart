import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  ListGroup,
  Image,
  Form,
  Button,
  Card,
  Container,
} from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import Message from '../components/Message';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  // NOTE: no need for an async function here as we are not awaiting the
  // resolution of a Promise
  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 100%)',
      minHeight: '80vh',
      padding: '2rem 0',
      margin: '-2rem -15px 0',
      paddingLeft: '15px',
      paddingRight: '15px'
    }}>
      <Container>
        <Row>
          <Col md={8}>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 8px 24px rgba(99, 102, 241, 0.12)',
              border: '2px solid #e9d5ff',
              marginBottom: '2rem'
            }}>
              <h1 style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: '800',
                marginBottom: '1.5rem',
                fontSize: '2.5rem'
              }}>🛒 Shopping Cart</h1>
              {cartItems.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '3rem 2rem',
                  background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 100%)',
                  borderRadius: '16px',
                  border: '2px dashed #c4b5fd'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛍️</div>
                  <h3 style={{ color: '#6366f1', marginBottom: '1rem' }}>Your cart is empty</h3>
                  <Link to='/' style={{
                    display: 'inline-block',
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    color: 'white',
                    padding: '0.875rem 2rem',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    fontWeight: '700',
                    marginTop: '1rem',
                    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.35)'
                  }}>← Continue Shopping</Link>
                </div>
              ) : (
                <ListGroup variant='flush'>
                  {cartItems.map((item) => (
                    <ListGroup.Item key={item._id} style={{
                      background: 'linear-gradient(135deg, #ffffff 0%, #faf5ff 100%)',
                      borderRadius: '16px',
                      marginBottom: '1rem',
                      padding: '1.5rem',
                      border: '2px solid #e9d5ff',
                      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.08)',
                      transition: 'all 0.3s ease'
                    }}>
                      <Row className="align-items-center">
                        <Col md={2}>
                          <div style={{
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            border: '2px solid #e9d5ff'
                          }}>
                            <Image src={item.image} alt={item.name} fluid />
                          </div>
                        </Col>
                        <Col md={3}>
                          <Link to={`/product/${item._id}`} style={{
                            color: '#6366f1',
                            fontWeight: '700',
                            fontSize: '1.1rem',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease'
                          }}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={2}>
                          <span style={{
                            fontSize: '1.3rem',
                            fontWeight: '800',
                            background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                          }}>₹{item.price}</span>
                        </Col>
                        <Col md={3}>
                          <Form.Control
                            as='select'
                            value={item.qty}
                            onChange={(e) =>
                              addToCartHandler(item, Number(e.target.value))
                            }
                            style={{
                              borderRadius: '10px',
                              border: '2px solid #c4b5fd',
                              padding: '0.75rem',
                              fontWeight: '600',
                              color: '#6366f1',
                              background: 'white'
                            }}
                          >
                            {[...Array(item.countInStock).keys()].map((x) => (
                              <option key={x + 1} value={x + 1}>
                                Qty: {x + 1}
                              </option>
                            ))}
                          </Form.Control>
                        </Col>
                        <Col md={2} className="text-center">
                          <Button
                            type='button'
                            variant='light'
                            onClick={() => removeFromCartHandler(item._id)}
                            style={{
                              borderRadius: '10px',
                              padding: '0.75rem 1rem',
                              border: '2px solid #fee2e2',
                              background: '#fef2f2',
                              color: '#dc2626',
                              fontWeight: '600',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <FaTrash style={{ fontSize: '1.2rem' }} />
                          </Button>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </div>
          </Col>
          <Col md={4}>
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 12px 32px rgba(99, 102, 241, 0.35)',
              color: 'white',
              overflow: 'hidden',
              position: 'sticky',
              top: '2rem'
            }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                padding: '2rem'
              }}>
                <h3 style={{
                  color: 'white',
                  marginBottom: '2rem',
                  fontWeight: '800',
                  fontSize: '1.8rem'
                }}>Order Summary</h3>
                <ListGroup variant='flush'>
                  <ListGroup.Item style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '1rem 0',
                    color: 'white'
                  }}>
                    <Row>
                      <Col style={{ fontSize: '1.1rem', opacity: '0.9' }}>
                        Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})
                      </Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '1.5rem 0',
                    color: 'white'
                  }}>
                    <Row>
                      <Col style={{ fontSize: '1.2rem', opacity: '0.9' }}>Subtotal:</Col>
                      <Col className="text-end">
                        <span style={{
                          fontSize: '2rem',
                          fontWeight: '800',
                          color: 'white'
                        }}>
                          ₹{cartItems
                            .reduce((acc, item) => acc + item.qty * item.price, 0)
                            .toFixed(2)}
                        </span>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '1.5rem 0 0 0'
                  }}>
                    <Button
                      type='button'
                      className='btn-block'
                      disabled={cartItems.length === 0}
                      onClick={checkoutHandler}
                      style={{
                        width: '100%',
                        padding: '1.25rem',
                        borderRadius: '12px',
                        border: 'none',
                        background: 'white',
                        color: '#6366f1',
                        fontWeight: '800',
                        fontSize: '1.2rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      🚀 Proceed To Checkout
                    </Button>
                  </ListGroup.Item>
                </ListGroup>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CartScreen;
