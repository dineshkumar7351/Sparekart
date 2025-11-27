import { Link } from 'react-router-dom';
import { Carousel, Image } from 'react-bootstrap';
import Message from './Message';
import { useGetTopProductsQuery } from '../slices/productsApiSlice';

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  return isLoading ? null : error ? (
    <Message variant='danger'>{error?.data?.message || error.error}</Message>
  ) : (
    <Carousel 
      pause='hover' 
      className='professional-carousel mb-4'
      indicators={true}
      controls={true}
      fade={true}
      interval={4000}
    >
      {products.map((product) => (
        <Carousel.Item key={product._id}>
          <Link to={`/product/${product._id}`} className="carousel-link">
            <div className="carousel-image-container">
              <Image 
                src={product.image} 
                alt={product.name} 
                fluid 
                className="carousel-image"
                loading="eager"
                decoding="sync"
                style={{
                  imageRendering: 'crisp-edges',
                  WebkitImageRendering: 'crisp-edges',
                  msInterpolationMode: 'bicubic'
                }}
              />
              <div className="carousel-overlay"></div>
            </div>
            <Carousel.Caption className='professional-carousel-caption'>
              <div className="carousel-content">
                <h2 className='carousel-title'>
                  {product.name}
                </h2>
                <p className="carousel-description">
                  Premium quality spare parts with guaranteed authenticity
                </p>
                <div className="carousel-price-badge">
                  <span className="price-label">Starting from</span>
                  <span className="price-amount">₹{product.price}</span>
                </div>
                <div className="carousel-cta">
                  <span className="cta-text">Shop Now →</span>
                </div>
              </div>
            </Carousel.Caption>
          </Link>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default ProductCarousel;
