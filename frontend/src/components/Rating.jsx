import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const Rating = ({ value, text, color = '#fbbf24' }) => {
  const stars = [];
  
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ 
        color, 
        fontSize: '1rem',
        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))',
        transition: 'all 0.2s ease'
      }}>
        {value >= i ? (
          <FaStar />
        ) : value >= i - 0.5 ? (
          <FaStarHalfAlt />
        ) : (
          <FaRegStar style={{ color: '#e5e7eb' }} />
        )}
      </span>
    );
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
      <div style={{
        display: 'flex',
        gap: '2px'
      }}>
        {stars}
      </div>
      {text && (
        <span style={{
          fontSize: '0.85rem',
          color: '#6b7280',
          fontWeight: '500'
        }}>
          ({text} reviews)
        </span>
      )}
    </div>
  );
};

export default Rating;
