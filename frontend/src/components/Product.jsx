import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import Rating from './Rating';
import { addToCart } from '../slices/cartSlice';

const Product = ({ product }) => {
  const dispatch = useDispatch();

  const addToCartHandler = () => {
    if (product.countInStock === 0) {
      toast.error('Product is out of stock');
      return;
    }
    
    dispatch(addToCart({ ...product, qty: 1 }));
    toast.success('Item added to cart');
  };

  return (
    <Card 
      style={{
        height: '100%',
        border: 'none',
        borderRadius: '20px',
        overflow: 'hidden',
        background: 'white',
        boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
      }}
    >
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '20px 20px 0 0'
      }}>
        <Link to={`/product/${product._id}`}>
          <Card.Img 
            src={product.image} 
            variant='top' 
            style={{
              height: '250px',
              objectFit: 'cover',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          />
        </Link>
        
        {/* Stock Badge */}
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: product.countInStock > 0 
            ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
            : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: '12px',
          fontSize: '0.8rem',
          fontWeight: '600',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }}>
          {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
        </div>

        {/* Brand Badge */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '8px',
          fontSize: '0.75rem',
          fontWeight: '600'
        }}>
          {product.brand}
        </div>
      </div>

      <Card.Body style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div>
          <Link 
            to={`/product/${product._id}`} 
            style={{ 
              textDecoration: 'none', 
              color: 'inherit' 
            }}
          >
            <Card.Title 
              style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#1f2937',
                lineHeight: '1.4',
                marginBottom: '0.5rem',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {product.name}
            </Card.Title>
          </Link>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem'
          }}>
            <Rating
              value={product.rating}
              text={`${product.numReviews}`}
            />
          </div>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <Card.Text 
              style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                margin: 0
              }}
            >
              ₹{product.price}
            </Card.Text>
          </div>
          
          <Button
            style={{
              width: '100%',
              background: product.countInStock > 0 
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 20px',
              fontSize: '0.9rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.25)',
              cursor: product.countInStock === 0 ? 'not-allowed' : 'pointer'
            }}
            disabled={product.countInStock === 0}
            onClick={addToCartHandler}
            onMouseEnter={(e) => {
              if (product.countInStock > 0) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.35)';
              }
            }}
            onMouseLeave={(e) => {
              if (product.countInStock > 0) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.25)';
              }
            }}
          >
            {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Product;
