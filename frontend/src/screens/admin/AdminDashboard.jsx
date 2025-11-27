import { Row, Col, Card } from 'react-bootstrap';
import { FaUsers, FaShoppingCart, FaBox, FaChartLine, FaRupeeSign, FaTruck } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { useGetUsersQuery } from '../../slices/usersApiSlice';
import { useGetProductsQuery } from '../../slices/productsApiSlice';

const AdminDashboard = () => {
  const { data: orders, isLoading: ordersLoading } = useGetOrdersQuery();
  const { data: users, isLoading: usersLoading } = useGetUsersQuery();
  const { data: productsData, isLoading: productsLoading } = useGetProductsQuery({});

  const isLoading = ordersLoading || usersLoading || productsLoading;

  // Calculate statistics
  const totalOrders = orders?.length || 0;
  const totalUsers = users?.length || 0;
  const totalProducts = productsData?.products?.length || 0;
  
  const totalRevenue = orders?.reduce((sum, order) => sum + order.totalPrice, 0) || 0;
  const paidOrders = orders?.filter(order => order.isPaid).length || 0;
  const deliveredOrders = orders?.filter(order => order.isDelivered).length || 0;

  const recentOrders = orders?.slice(0, 5) || [];

  if (isLoading) {
    return <Loader />;
  }

  const StatCard = ({ title, value, icon, color, linkTo, subtitle }) => (
    <Card style={{
      background: `linear-gradient(135deg, ${color}10 0%, ${color}05 100%)`,
      border: `2px solid ${color}20`,
      borderRadius: '20px',
      height: '100%',
      transition: 'all 0.3s ease',
      cursor: linkTo ? 'pointer' : 'default'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = `0 12px 32px ${color}30`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = `0 4px 16px ${color}20`;
    }}>
      <Card.Body style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ color: color, fontSize: '2.5rem', fontWeight: '900', margin: 0 }}>
              {value}
            </h3>
            <p style={{ color: '#64748b', fontSize: '1.1rem', fontWeight: '600', margin: '0.5rem 0 0 0' }}>
              {title}
            </p>
            {subtitle && (
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '0.25rem 0 0 0' }}>
                {subtitle}
              </p>
            )}
          </div>
          <div style={{
            background: `linear-gradient(135deg, ${color} 0%, ${color}aa 100%)`,
            borderRadius: '50%',
            width: '70px',
            height: '70px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '1.8rem'
          }}>
            {icon}
          </div>
        </div>
        {linkTo && (
          <Link to={linkTo} style={{
            color: color,
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: '600',
            marginTop: '1rem',
            display: 'inline-block'
          }}>
            View Details →
          </Link>
        )}
      </Card.Body>
    </Card>
  );

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      background: 'linear-gradient(135deg, #fef3ff 0%, #f5f3ff 50%, #ede9fe 100%)',
      padding: '2rem 0'
    }}>
      <div className="container">
        {/* Welcome Header */}
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          borderRadius: '20px',
          padding: '3rem',
          marginBottom: '3rem',
          boxShadow: '0 12px 40px rgba(99, 102, 241, 0.3)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            background: 'radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)',
            pointerEvents: 'none'
          }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h1 style={{ margin: 0, fontSize: '3rem', fontWeight: '900' }}>🚀 Admin Dashboard</h1>
            <p style={{ margin: '1rem 0 0 0', opacity: 0.9, fontSize: '1.3rem' }}>
              Welcome to your command center! Manage your SpareParts Pro business efficiently.
            </p>
          </div>
        </div>

        {/* Statistics Cards */}
        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <StatCard
              title="Total Orders"
              value={totalOrders}
              icon={<FaShoppingCart />}
              color="#6366f1"
              linkTo="/admin/orderlist"
              subtitle={`${paidOrders} paid, ${deliveredOrders} delivered`}
            />
          </Col>
          <Col md={4} className="mb-4">
            <StatCard
              title="Total Revenue"
              value={`₹${totalRevenue.toLocaleString()}`}
              icon={<FaRupeeSign />}
              color="#10b981"
              subtitle={`From ${paidOrders} paid orders`}
            />
          </Col>
          <Col md={4} className="mb-4">
            <StatCard
              title="Total Users"
              value={totalUsers}
              icon={<FaUsers />}
              color="#f59e0b"
              linkTo="/admin/userlist"
              subtitle="Registered customers"
            />
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <StatCard
              title="Products"
              value={totalProducts}
              icon={<FaBox />}
              color="#8b5cf6"
              linkTo="/admin/productlist"
              subtitle="In inventory"
            />
          </Col>
          <Col md={4} className="mb-4">
            <StatCard
              title="Pending Orders"
              value={totalOrders - deliveredOrders}
              icon={<FaTruck />}
              color="#ef4444"
              subtitle="Awaiting delivery"
            />
          </Col>
          <Col md={4} className="mb-4">
            <StatCard
              title="Conversion Rate"
              value={`${totalOrders > 0 ? ((paidOrders / totalOrders) * 100).toFixed(1) : 0}%`}
              icon={<FaChartLine />}
              color="#14b8a6"
              subtitle="Payment success rate"
            />
          </Col>
        </Row>

        {/* Quick Actions */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 8px 32px rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.1)',
          marginBottom: '2rem'
        }}>
          <h3 style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '1.8rem',
            fontWeight: '800',
            marginBottom: '1.5rem'
          }}>⚡ Quick Actions</h3>
          
          <Row>
            <Col md={3} className="mb-3">
              <Link to="/admin/productlist" style={{
                display: 'block',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: 'white',
                padding: '1.5rem',
                borderRadius: '16px',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 24px rgba(99, 102, 241, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 16px rgba(99, 102, 241, 0.3)';
              }}>
                <FaBox style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: '700' }}>Manage Products</div>
              </Link>
            </Col>
            <Col md={3} className="mb-3">
              <Link to="/admin/userlist" style={{
                display: 'block',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                padding: '1.5rem',
                borderRadius: '16px',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 16px rgba(16, 185, 129, 0.3)';
              }}>
                <FaUsers style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: '700' }}>Manage Users</div>
              </Link>
            </Col>
            <Col md={3} className="mb-3">
              <Link to="/admin/orderlist" style={{
                display: 'block',
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                color: 'white',
                padding: '1.5rem',
                borderRadius: '16px',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(245, 158, 11, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 24px rgba(245, 158, 11, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 16px rgba(245, 158, 11, 0.3)';
              }}>
                <FaShoppingCart style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: '700' }}>View Orders</div>
              </Link>
            </Col>
            <Col md={3} className="mb-3">
              <div style={{
                display: 'block',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                color: 'white',
                padding: '1.5rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 4px 16px rgba(139, 92, 246, 0.3)'
              }}>
                <FaChartLine style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: '700' }}>Analytics</div>
                <small style={{ opacity: 0.8 }}>Coming Soon</small>
              </div>
            </Col>
          </Row>
        </div>

        {/* Recent Orders */}
        {recentOrders.length > 0 && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 8px 32px rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.1)'
          }}>
            <h3 style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: '1.8rem',
              fontWeight: '800',
              marginBottom: '1.5rem'
            }}>📋 Recent Orders</h3>
            
            {recentOrders.map((order, index) => (
              <div key={order._id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                borderBottom: index === recentOrders.length - 1 ? 'none' : '1px solid #f1f5f9',
                borderRadius: '12px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fafbff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '700'
                  }}>
                    {order.user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>
                      {order.user?.name || 'Unknown User'}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                      Order #{order._id.substring(0, 8)}...
                    </div>
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '700', color: '#059669', fontSize: '1.1rem' }}>
                    ₹{order.totalPrice}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short'
                    })}
                  </div>
                </div>
                
                <Link to={`/order/${order._id}`} style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  View
                </Link>
              </div>
            ))}
            
            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
              <Link to="/admin/orderlist" style={{
                color: '#6366f1',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                View All Orders →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;