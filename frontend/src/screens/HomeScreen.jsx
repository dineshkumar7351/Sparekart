import { Row, Col, Container, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import { Link } from 'react-router-dom';
import Product from '../components/Product';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Paginate from '../components/Paginate';
import ProductCarousel from '../components/ProductCarousel';
import Meta from '../components/Meta';

const HomeScreen = () => {
  const { pageNumber, keyword } = useParams();

  const { data, isLoading, error } = useGetProductsQuery({
    keyword,
    pageNumber,
  });

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 50%, #e2e8f0 100%)',
      paddingTop: '2rem'
    }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4rem 0',
        marginBottom: '3rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          animation: 'fadeIn 1s ease-out'
        }} />
        <Container style={{ position: 'relative', zIndex: 2 }}>
          <Row className="align-items-center">
            <Col md={8}>
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '900',
                marginBottom: '1rem',
                textShadow: '0 4px 8px rgba(0,0,0,0.3)',
                animation: 'slideInUp 0.8s ease-out'
              }}>
                Premium Auto Parts
              </h1>
              <p style={{
                fontSize: '1.2rem',
                opacity: 0.9,
                marginBottom: '2rem',
                animation: 'slideInUp 0.8s ease-out 0.2s both'
              }}>
                Discover high-quality spare parts for your vehicle. Fast delivery, genuine parts, unbeatable prices.
              </p>
              <div style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                animation: 'slideInUp 0.8s ease-out 0.4s both'
              }}>
                <Button
                  style={{
                    background: 'white',
                    color: '#667eea',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontWeight: '600',
                    boxShadow: '0 4px 15px rgba(255,255,255,0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(255,255,255,0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(255,255,255,0.3)';
                  }}
                >
                  Shop Now
                </Button>
                <Button
                  variant="outline-light"
                  style={{
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontWeight: '600',
                    borderWidth: '2px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = 'white';
                    e.target.style.color = '#667eea';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = 'white';
                  }}
                >
                  Learn More
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {/* Features Section */}
        <Row className="mb-5">
          <Col>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              marginBottom: '2rem'
            }}>
              <Row className="text-center">
                <Col md={4} className="mb-4">
                  <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    color: 'white',
                    fontSize: '1.5rem'
                  }}>
                    🚚
                  </div>
                  <h5 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>Fast Delivery</h5>
                  <p style={{ color: '#6b7280', margin: 0 }}>Quick shipping across India with real-time tracking</p>
                </Col>
                <Col md={4} className="mb-4">
                  <div style={{
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    color: 'white',
                    fontSize: '1.5rem'
                  }}>
                    ✅
                  </div>
                  <h5 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>Genuine Parts</h5>
                  <p style={{ color: '#6b7280', margin: 0 }}>100% authentic spare parts from trusted manufacturers</p>
                </Col>
                <Col md={4} className="mb-4">
                  <div style={{
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    color: 'white',
                    fontSize: '1.5rem'
                  }}>
                    💰
                  </div>
                  <h5 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>Best Prices</h5>
                  <p style={{ color: '#6b7280', margin: 0 }}>Competitive pricing with regular discounts and offers</p>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>

        {/* Products Section */}
        {!keyword && (
          <div style={{ marginBottom: '3rem' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '3rem'
            }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '1rem'
              }}>
                Featured Products
              </h2>
              <p style={{
                fontSize: '1.1rem',
                color: '#6b7280',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Explore our carefully curated selection of premium auto parts
              </p>
            </div>
          </div>
        )}

        <ProductCarousel />

        {isLoading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '300px'
          }}>
            <Loader />
          </div>
        ) : error ? (
          <Message variant='danger'>
            {error?.data?.message || error.error}
          </Message>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '2rem',
              marginBottom: '3rem'
            }}>
              {data.products.map((product, index) => (
                <div
                  key={product._id}
                  style={{
                    animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <Product product={product} />
                </div>
              ))}
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: '3rem'
            }}>
              <Paginate
                pages={data.pages}
                page={data.page}
                keyword={keyword ? keyword : ''}
              />
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default HomeScreen;
