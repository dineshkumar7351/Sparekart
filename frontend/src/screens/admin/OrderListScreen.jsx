import { useState } from 'react';
import { Table, Button, Modal, Form, Badge } from 'react-bootstrap';
import { FaTimes, FaCheck, FaCreditCard, FaTruck, FaMoneyBillWave, FaPaypal, FaGooglePay, FaMotorcycle, FaCar, FaShippingFast } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { useGetOrdersQuery, usePayOrderMutation, useDeliverOrderMutation } from '../../slices/ordersApiSlice';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const OrderListScreen = () => {
  const { data: orders, isLoading, error, refetch } = useGetOrdersQuery();
  const [payOrder] = usePayOrderMutation();
  const [deliverOrder] = useDeliverOrderMutation();
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  const paymentMethods = [
    { value: 'razorpay', label: 'Razorpay (UPI/Cards)', icon: FaCreditCard, color: '#6366f1' },
    { value: 'paytm', label: 'Paytm Wallet', icon: FaMoneyBillWave, color: '#0891b2' },
    { value: 'googlepay', label: 'Google Pay', icon: FaGooglePay, color: '#34d399' },
    { value: 'phonepe', label: 'PhonePe', icon: FaPaypal, color: '#8b5cf6' },
    { value: 'cash', label: 'Cash on Delivery', icon: FaMoneyBillWave, color: '#f59e0b' }
  ];

  const deliveryMethods = [
    { value: 'standard', label: 'Standard Delivery (5-7 days)', icon: FaTruck, color: '#6366f1', fee: 'Free' },
    { value: 'express', label: 'Express Delivery (2-3 days)', icon: FaShippingFast, color: '#8b5cf6', fee: '₹50' },
    { value: 'same_day', label: 'Same Day Delivery', icon: FaMotorcycle, color: '#ef4444', fee: '₹150' },
    { value: 'pickup', label: 'Store Pickup', icon: FaCar, color: '#10b981', fee: 'Free' }
  ];

  const markAsPaidHandler = async () => {
    try {
      const selectedMethod = paymentMethods.find(method => method.value === paymentMethod);
      await payOrder({ 
        orderId: selectedOrderId, 
        details: { 
          razorpayOrderId: `admin_order_${selectedOrderId.slice(-8)}`,
          razorpayPaymentId: `admin_payment_${Date.now()}`,
          razorpaySignature: `admin_signature_${Date.now()}`,
          id: `${paymentMethod}_${Date.now()}`,
          status: 'captured',
          update_time: new Date().toISOString(),
          payer: { email_address: 'admin@proshop.com' },
          payment_method: selectedMethod.label
        } 
      }).unwrap();
      toast.success(`Order marked as paid via ${selectedMethod.label}`);
      setShowPaymentModal(false);
      setSelectedOrderId('');
      refetch();
    } catch (error) {
      console.error('Payment update error:', error);
      toast.error(error?.data?.message || 'Failed to mark order as paid');
    }
  };

  const markAsDeliveredHandler = async () => {
    try {
      const selectedMethod = deliveryMethods.find(method => method.value === deliveryMethod);
      await deliverOrder(selectedOrderId).unwrap();
      toast.success(`Order marked as delivered via ${selectedMethod.label}`);
      setShowDeliveryModal(false);
      setSelectedOrderId('');
      setDeliveryNotes('');
      refetch();
    } catch (error) {
      toast.error(error?.data?.message || 'Failed to mark order as delivered');
    }
  };

  const openPaymentModal = (orderId) => {
    setSelectedOrderId(orderId);
    setShowPaymentModal(true);
  };

  const openDeliveryModal = (orderId) => {
    setSelectedOrderId(orderId);
    setShowDeliveryModal(true);
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 50%, #ede9fe 100%)',
      padding: '2rem 0'
    }}>
      <div className="container">
        {/* Admin Header */}
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          borderRadius: '20px',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 12px 40px rgba(99, 102, 241, 0.3)',
          color: 'white'
        }}>
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: '800' }}>📦 Order Management</h1>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9, fontSize: '1.1rem' }}>Track and manage customer orders</p>
        </div>

        {/* Content */}
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Message variant='danger'>
            {error?.data?.message || error.error}
          </Message>
        ) : (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 8px 32px rgba(99, 102, 241, 0.1)',
            overflow: 'hidden',
            border: '1px solid rgba(99, 102, 241, 0.1)'
          }}>
            <Table responsive style={{ margin: 0 }}>
              <thead style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                borderBottom: '2px solid #e5e7eb'
              }}>
                <tr>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>ORDER ID</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>CUSTOMER</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>DATE</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>TOTAL</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem', textAlign: 'center' }}>PAYMENT</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem', textAlign: 'center' }}>DELIVERY</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem', textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order._id} style={{
                    borderBottom: index === orders.length - 1 ? 'none' : '1px solid #f1f5f9',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#fafbff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}>
                    <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#64748b', fontFamily: 'monospace' }}>
                      #{order._id.substring(0, 8)}...
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #14b8a6 0%, #0891b2 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: '700',
                          fontSize: '1.2rem'
                        }}>
                          {order.user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span style={{ fontWeight: '600', color: '#1e293b' }}>
                          {order.user?.name || 'Unknown User'}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', color: '#475569' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td style={{ padding: '1rem', fontWeight: '700', color: '#059669', fontSize: '1.1rem' }}>
                      ₹{order.totalPrice}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {order.isPaid ? (
                        <div style={{
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          color: 'white',
                          padding: '0.4rem 0.8rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}>
                          <FaCheck size={10} /> Paid {new Date(order.paidAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
                          <div style={{
                            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                            color: 'white',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.3rem'
                          }}>
                            <FaTimes size={10} /> Pending
                          </div>
                          <Button
                            size="sm"
                            onClick={() => openPaymentModal(order._id)}
                            style={{
                              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '0.3rem 0.6rem',
                              fontSize: '0.75rem',
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}
                          >
                            <FaCreditCard size={10} /> Select Payment
                          </Button>
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {order.isDelivered ? (
                        <div style={{
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          color: 'white',
                          padding: '0.4rem 0.8rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}>
                          <FaCheck size={10} /> Delivered {new Date(order.deliveredAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
                          <div style={{
                            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                            color: 'white',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.3rem'
                          }}>
                            <FaTimes size={10} /> Pending
                          </div>
                          <Button
                            size="sm"
                            onClick={() => openDeliveryModal(order._id)}
                            disabled={!order.isPaid}
                            style={{
                              background: order.isPaid ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '0.3rem 0.6rem',
                              fontSize: '0.75rem',
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              cursor: order.isPaid ? 'pointer' : 'not-allowed'
                            }}
                            title={!order.isPaid ? 'Payment must be completed before delivery' : 'Select delivery method'}
                          >
                            <FaTruck size={10} /> Select Delivery
                          </Button>
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <Button
                        as={Link}
                        to={`/order/${order._id}`}
                        style={{
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.5rem 1rem',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-1px)';
                          e.target.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 2px 8px rgba(99, 102, 241, 0.3)';
                        }}
                      >
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </div>
      
      {/* Payment Method Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)} centered>
        <Modal.Header closeButton style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          border: 'none'
        }}>
          <Modal.Title style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaCreditCard /> Select Payment Method
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '2rem' }}>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label style={{ fontWeight: '600', marginBottom: '1rem' }}>Payment Method</Form.Label>
              {paymentMethods.map((method) => {
                const IconComponent = method.icon;
                return (
                  <Form.Check
                    key={method.value}
                    type="radio"
                    name="paymentMethod"
                    id={method.value}
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    label={
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        background: paymentMethod === method.value ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                        border: paymentMethod === method.value ? '2px solid #6366f1' : '2px solid transparent',
                        transition: 'all 0.3s ease'
                      }}>
                        <IconComponent style={{ color: method.color, fontSize: '1.2rem' }} />
                        <span style={{ fontWeight: '500' }}>{method.label}</span>
                      </div>
                    }
                    style={{ marginBottom: '0.75rem' }}
                  />
                );
              })}
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ border: 'none', padding: '1rem 2rem 2rem 2rem' }}>
          <Button 
            variant="outline-secondary" 
            onClick={() => setShowPaymentModal(false)}
            style={{ borderRadius: '8px', padding: '0.5rem 1.5rem' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={markAsPaidHandler}
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              border: 'none',
              borderRadius: '8px',
              padding: '0.5rem 1.5rem',
              fontWeight: '600'
            }}
          >
            Confirm Payment
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delivery Method Modal */}
      <Modal show={showDeliveryModal} onHide={() => setShowDeliveryModal(false)} centered>
        <Modal.Header closeButton style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          border: 'none'
        }}>
          <Modal.Title style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaTruck /> Select Delivery Method
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '2rem' }}>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label style={{ fontWeight: '600', marginBottom: '1rem' }}>Delivery Method</Form.Label>
              {deliveryMethods.map((method) => {
                const IconComponent = method.icon;
                return (
                  <Form.Check
                    key={method.value}
                    type="radio"
                    name="deliveryMethod"
                    id={method.value}
                    value={method.value}
                    checked={deliveryMethod === method.value}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                    label={
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        background: deliveryMethod === method.value ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                        border: deliveryMethod === method.value ? '2px solid #6366f1' : '2px solid #e5e7eb',
                        transition: 'all 0.3s ease'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <IconComponent style={{ color: method.color, fontSize: '1.2rem' }} />
                          <span style={{ fontWeight: '500' }}>{method.label}</span>
                        </div>
                        <Badge 
                          bg={method.fee === 'Free' ? 'success' : 'warning'}
                          style={{ borderRadius: '12px', padding: '0.3rem 0.6rem' }}
                        >
                          {method.fee}
                        </Badge>
                      </div>
                    }
                    style={{ marginBottom: '0.75rem' }}
                  />
                );
              })}
            </Form.Group>
            <Form.Group>
              <Form.Label style={{ fontWeight: '600' }}>Delivery Notes (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Add any special delivery instructions..."
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                style={{
                  borderRadius: '8px',
                  border: '2px solid #e5e7eb',
                  padding: '0.75rem',
                  fontSize: '0.9rem'
                }}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ border: 'none', padding: '1rem 2rem 2rem 2rem' }}>
          <Button 
            variant="outline-secondary" 
            onClick={() => setShowDeliveryModal(false)}
            style={{ borderRadius: '8px', padding: '0.5rem 1.5rem' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={markAsDeliveredHandler}
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              border: 'none',
              borderRadius: '8px',
              padding: '0.5rem 1.5rem',
              fontWeight: '600'
            }}
          >
            Confirm Delivery
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default OrderListScreen;
