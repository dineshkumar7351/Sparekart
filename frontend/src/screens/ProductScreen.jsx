import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  Image,
  ListGroup,
  Card,
  Button,
  Form,
} from 'react-bootstrap';
import { toast } from 'react-toastify';
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from '../slices/productsApiSlice';
import Rating from '../components/Rating';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Meta from '../components/Meta';
import { addToCart } from '../slices/cartSlice';

const ProductScreen = () => {
  const { id: productId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  const {
    data: product,
    isLoading,
    refetch,
    error,
  } = useGetProductDetailsQuery(productId);

  const { userInfo } = useSelector((state) => state.auth);

  const [createReview, { isLoading: loadingProductReview }] =
    useCreateReviewMutation();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success('Review created successfully');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <>
      <Link className='btn my-3' to='/' style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        padding: '0.75rem 1.5rem',
        fontWeight: '600',
        boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
        transition: 'all 0.3s ease'
      }}>
        ← Go Back
      </Link>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <>
          <Meta title={product.name} description={product.description} />
          <Row className="g-4">
            <Col md={5}>
              <div style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.15)',
                background: 'linear-gradient(135deg, #ffffff 0%, #faf5ff 100%)',
                padding: '2rem',
                border: '2px solid #e9d5ff'
              }}>
                <Image src={product.image} alt={product.name} fluid style={{
                  borderRadius: '16px',
                  transition: 'transform 0.3s ease'
                }} />
              </div>
            </Col>
            <Col md={4}>
              <Card style={{
                border: 'none',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #ffffff 0%, #faf5ff 100%)',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.12)',
                padding: '1.5rem'
              }}>
                <ListGroup variant='flush' style={{ background: 'transparent' }}>
                  <ListGroup.Item style={{ background: 'transparent', border: 'none', padding: '1rem 0' }}>
                    <h2 style={{
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontWeight: '800',
                      fontSize: '2rem',
                      marginBottom: '1rem'
                    }}>{product.name}</h2>
                  </ListGroup.Item>
                  <ListGroup.Item style={{ background: 'transparent', border: 'none', padding: '1rem 0' }}>
                    <Rating
                      value={product.rating}
                      text={`${product.numReviews} reviews`}
                    />
                  </ListGroup.Item>
                  <ListGroup.Item style={{ background: 'transparent', border: 'none', padding: '1rem 0' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '1rem',
                      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 100%)',
                      borderRadius: '12px',
                      border: '2px solid #e9d5ff'
                    }}>
                      <span style={{ fontSize: '1.1rem', color: '#6b7280' }}>Price:</span>
                      <span style={{
                        fontSize: '2rem',
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}>₹{product.price}</span>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item style={{ background: 'transparent', border: 'none', padding: '1rem 0' }}>
                    <div style={{
                      padding: '1rem',
                      background: '#fafafa',
                      borderRadius: '12px',
                      lineHeight: '1.7',
                      color: '#374151'
                    }}>
                      <strong style={{ color: '#6366f1', display: 'block', marginBottom: '0.5rem' }}>Description:</strong>
                      {product.description}
                    </div>
                  </ListGroup.Item>
                </ListGroup>
              </Card>
            </Col>
            <Col md={3}>
              <Card style={{
                border: 'none',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
                color: 'white',
                overflow: 'hidden'
              }}>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  padding: '1.5rem'
                }}>
                  <h4 style={{ color: 'white', marginBottom: '1.5rem', fontWeight: '700' }}>Product Details</h4>
                  <ListGroup variant='flush'>
                    <ListGroup.Item style={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                      padding: '1rem 0',
                      color: 'white'
                    }}>
                      <Row>
                        <Col style={{ opacity: '0.9' }}>Price:</Col>
                        <Col>
                          <strong style={{ fontSize: '1.3rem' }}>₹{product.price}</strong>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item style={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                      padding: '1rem 0',
                      color: 'white'
                    }}>
                      <Row>
                        <Col style={{ opacity: '0.9' }}>Status:</Col>
                        <Col>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            background: product.countInStock > 0 ? '#10b981' : '#ef4444',
                            color: 'white',
                            fontSize: '0.85rem',
                            fontWeight: '600'
                          }}>
                            {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                          </span>
                        </Col>
                      </Row>
                    </ListGroup.Item>

                    {product.countInStock > 0 && (
                      <ListGroup.Item style={{
                        background: 'transparent',
                        border: 'none',
                        padding: '1rem 0',
                        color: 'white'
                      }}>
                        <Row>
                          <Col style={{ opacity: '0.9' }}>Quantity:</Col>
                          <Col>
                            <Form.Control
                              as='select'
                              value={qty}
                              onChange={(e) => setQty(Number(e.target.value))}
                              style={{
                                borderRadius: '10px',
                                border: '2px solid rgba(255, 255, 255, 0.3)',
                                background: 'rgba(255, 255, 255, 0.95)',
                                fontWeight: '600',
                                color: '#6366f1'
                              }}
                            >
                              {[...Array(product.countInStock).keys()].map(
                                (x) => (
                                  <option key={x + 1} value={x + 1}>
                                    {x + 1}
                                  </option>
                                )
                              )}
                            </Form.Control>
                          </Col>
                        </Row>
                      </ListGroup.Item>
                    )}

                    <ListGroup.Item style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '1.5rem 0 0 0'
                    }}>
                      <Button
                        className='btn-block'
                        type='button'
                        disabled={product.countInStock === 0}
                        onClick={addToCartHandler}
                        style={{
                          width: '100%',
                          padding: '1rem',
                          borderRadius: '12px',
                          border: 'none',
                          background: 'white',
                          color: '#6366f1',
                          fontWeight: '700',
                          fontSize: '1.1rem',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {product.countInStock === 0 ? '✗ Out of Stock' : '🛒 Add To Cart'}
                      </Button>
                    </ListGroup.Item>
                  </ListGroup>
                </div>
              </Card>
            </Col>
          </Row>
          <Row className='review' style={{ marginTop: '3rem' }}>
            <Col md={8}>
              <div style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #faf5ff 100%)',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.12)',
                border: '2px solid #e9d5ff'
              }}>
                <h2 style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '800',
                  marginBottom: '1.5rem'
                }}>Customer Reviews</h2>
                {product.reviews.length === 0 && <Message>No Reviews Yet - Be the first to review!</Message>}
                <ListGroup variant='flush'>
                  {product.reviews.map((review) => (
                    <ListGroup.Item key={review._id} style={{
                      background: 'white',
                      borderRadius: '12px',
                      marginBottom: '1rem',
                      padding: '1.5rem',
                      border: '1px solid #e9d5ff',
                      boxShadow: '0 2px 8px rgba(99, 102, 241, 0.08)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                        <strong style={{ color: '#6366f1', fontSize: '1.1rem' }}>{review.name}</strong>
                        <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{review.createdAt.substring(0, 10)}</span>
                      </div>
                      <Rating value={review.rating} />
                      <p style={{ marginTop: '0.75rem', color: '#374151', lineHeight: '1.6' }}>{review.comment}</p>
                    </ListGroup.Item>
                  ))}
                  <ListGroup.Item style={{ background: 'transparent', border: 'none', padding: '2rem 0 0 0' }}>
                    <h3 style={{
                      color: '#6366f1',
                      fontWeight: '700',
                      marginBottom: '1.5rem'
                    }}>Write a Review</h3>

                    {loadingProductReview && <Loader />}

                    {userInfo ? (
                      <Form onSubmit={submitHandler}>
                        <Form.Group className='my-2' controlId='rating'>
                          <Form.Label style={{ fontWeight: '600', color: '#374151' }}>Rating</Form.Label>
                          <Form.Control
                            as='select'
                            required
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                            style={{
                              borderRadius: '10px',
                              border: '2px solid #e9d5ff',
                              padding: '0.75rem',
                              fontSize: '1rem'
                            }}
                          >
                            <option value=''>Select...</option>
                            <option value='1'>⭐ 1 - Poor</option>
                            <option value='2'>⭐⭐ 2 - Fair</option>
                            <option value='3'>⭐⭐⭐ 3 - Good</option>
                            <option value='4'>⭐⭐⭐⭐ 4 - Very Good</option>
                            <option value='5'>⭐⭐⭐⭐⭐ 5 - Excellent</option>
                          </Form.Control>
                        </Form.Group>
                        <Form.Group className='my-2' controlId='comment'>
                          <Form.Label style={{ fontWeight: '600', color: '#374151' }}>Comment</Form.Label>
                          <Form.Control
                            as='textarea'
                            rows='4'
                            required
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            style={{
                              borderRadius: '10px',
                              border: '2px solid #e9d5ff',
                              padding: '0.75rem',
                              fontSize: '1rem'
                            }}
                            placeholder="Share your experience with this product..."
                          ></Form.Control>
                        </Form.Group>
                        <Button
                          disabled={loadingProductReview}
                          type='submit'
                          style={{
                            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                            border: 'none',
                            borderRadius: '12px',
                            padding: '0.875rem 2rem',
                            fontWeight: '700',
                            fontSize: '1rem',
                            marginTop: '1rem',
                            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.35)'
                          }}
                        >
                          Submit Review
                        </Button>
                      </Form>
                    ) : (
                      <Message>
                        Please <Link to='/login' style={{ color: '#6366f1', fontWeight: '600' }}>sign in</Link> to write a review
                      </Message>
                    )}
                  </ListGroup.Item>
                </ListGroup>
              </div>
            </Col>
          </Row>
        </>
      )}
    </>
  );
};

export default ProductScreen;
