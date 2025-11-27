import { Alert } from 'react-bootstrap';

const Message = ({ variant, children, dismissible = false, onClose }) => {
  const getVariantStyles = (variant) => {
    const styles = {
      border: 'none',
      borderRadius: '15px',
      padding: '16px 20px',
      fontWeight: '500',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
      margin: '1rem 0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    };

    switch (variant) {
      case 'success':
        return {
          ...styles,
          background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
          color: '#047857',
          borderLeft: '4px solid #10b981'
        };
      case 'danger':
      case 'error':
        return {
          ...styles,
          background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
          color: '#dc2626',
          borderLeft: '4px solid #ef4444'
        };
      case 'warning':
        return {
          ...styles,
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          color: '#92400e',
          borderLeft: '4px solid #f59e0b'
        };
      case 'info':
        return {
          ...styles,
          background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
          color: '#1e40af',
          borderLeft: '4px solid #3b82f6'
        };
      default:
        return {
          ...styles,
          background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
          color: '#374151',
          borderLeft: '4px solid #6b7280'
        };
    }
  };

  const getIcon = (variant) => {
    switch (variant) {
      case 'success':
        return '✅';
      case 'danger':
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      default:
        return '📋';
    }
  };

  return (
    <Alert 
      variant={variant} 
      style={getVariantStyles(variant)}
      dismissible={dismissible}
      onClose={onClose}
    >
      <span style={{ fontSize: '1.2rem' }}>{getIcon(variant)}</span>
      <div style={{ flex: 1 }}>
        {children}
      </div>
    </Alert>
  );
};

Message.defaultProps = {
  variant: 'info',
};

export default Message;
