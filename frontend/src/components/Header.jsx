import { Navbar, Nav, Container, NavDropdown, Badge } from 'react-bootstrap';
import { 
  FaShoppingCart, 
  FaUser, 
  FaSearch, 
  FaCog, 
  FaUserShield,
  FaBox,
  FaClipboardList,
  FaUsers,
  FaSignInAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaInfoCircle,
  FaEnvelope,
  FaTruck,
  FaUndoAlt
} from 'react-icons/fa';
import { 
  BsBoxSeam 
} from 'react-icons/bs';
import { 
  MdDashboard,
  MdInventory,
  MdShoppingCart,
  MdPersonOutline,
  MdAdminPanelSettings
} from 'react-icons/md';
import { 
  HiOutlineShoppingBag,
  HiOutlineUser,
  HiOutlineSearch
} from 'react-icons/hi';
import { 
  BsCart3,
  BsPersonCircle,
  BsGear
} from 'react-icons/bs';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import SearchBox from './SearchBox';
import logo from '../assets/logo.png';
import { resetCart } from '../slices/cartSlice';

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart || { cartItems: [] });
  const { userInfo } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      // NOTE: here we need to reset cart state for when a user logs out so the next
      // user doesn't inherit the previous users cart and shipping
      dispatch(resetCart());
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
      <Navbar 
        expand='lg' 
        collapseOnSelect 
        style={{ 
          background: 'rgba(255, 255, 255, 0.95)', 
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
          padding: '0.75rem 0',
          backdropFilter: 'blur(20px)'
        }}
      >
        <Container>
          <Navbar.Brand 
            as={Link} 
            to='/' 
            style={{ 
              fontSize: '1.8rem',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              textDecoration: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
          >
            <FaShoppingCart style={{ fontSize: '1.8rem', color: '#fbbf24' }} />
            SpareParts Pro
          </Navbar.Brand>
          <Navbar.Toggle aria-controls='basic-navbar-nav' />
          <Navbar.Collapse id='basic-navbar-nav'>
            <Nav className='ms-auto'>
              <SearchBox />
              
              {/* Company Info Dropdown */}
              <NavDropdown 
                title={
                  <span style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    color: '#374151',
                    fontWeight: '600'
                  }} title="Company Info">
                    <FaInfoCircle style={{ fontSize: '1.3rem' }} />
                    Info
                  </span>
                }
                id='company-info' 
                style={{ color: '#374151' }}
                className="professional-dropdown"
              >
                <NavDropdown.Item as={Link} to='/about' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaInfoCircle style={{ color: '#667eea' }} />
                  About Us
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to='/contact' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaEnvelope style={{ color: '#10b981' }} />
                  Contact Us
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to='/shipping-info' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaTruck style={{ color: '#f59e0b' }} />
                  Shipping Info
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to='/returns-refunds' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaUndoAlt style={{ color: '#ef4444' }} />
                  Returns & Refunds
                </NavDropdown.Item>
              </NavDropdown>
              
              <Nav.Link 
                as={Link} 
                to='/cart' 
                style={{ 
                  color: '#374151',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  fontSize: '1rem',
                  background: 'transparent'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(102, 126, 234, 0.1)';
                  e.target.style.color = '#667eea';
                  e.target.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#374151';
                  e.target.style.transform = 'translateY(0)';
                }}
                title="Shopping Cart"
              >
                <BsCart3 style={{ fontSize: '1.4rem' }} /> 
                {cartItems && cartItems.length > 0 && (
                  <Badge 
                    pill 
                    style={{ 
                      backgroundColor: '#ec4899',
                      marginLeft: '5px',
                      fontSize: '0.75rem',
                      padding: '0.25rem 0.5rem',
                      boxShadow: '0 2px 4px rgba(236, 72, 153, 0.3)'
                    }}
                  >
                    {cartItems.reduce((a, c) => a + c.qty, 0)}
                  </Badge>
                )}
              </Nav.Link>
              {userInfo ? (
                <>
                  <NavDropdown 
                    title={
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} title="User Account">
                        <BsPersonCircle style={{ fontSize: '1.4rem' }} />
                      </span>
                    }
                    id='username' 
                    style={{ color: 'white' }}
                    className="professional-dropdown"
                  >
                    <NavDropdown.Item as={Link} to='/profile' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FaUserCircle style={{ color: '#3b82f6' }} />
                      Profile
                    </NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item onClick={logoutHandler} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FaSignOutAlt style={{ color: '#ef4444' }} />
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              ) : (
                <>
                  <Nav.Link 
                    as={Link} 
                    to='/login' 
                    style={{ 
                      color: '#374151',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      fontSize: '1rem',
                      background: 'transparent'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(102, 126, 234, 0.1)';
                      e.target.style.color = '#667eea';
                      e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#374151';
                      e.target.style.transform = 'translateY(0)';
                    }}
                    title="Sign In"
                  >
                    <FaSignInAlt style={{ fontSize: '1.3rem' }} /> 
                  </Nav.Link>
                  
                  <Nav.Link 
                    as={Link} 
                    to='/admin/login' 
                    style={{ 
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      color: 'white',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      marginLeft: '0.5rem',
                      transition: 'all 0.3s ease',
                      fontSize: '0.9rem',
                      border: '2px solid rgba(255,255,255,0.2)'
                    }}
                    className="admin-login-btn"
                    title="Admin Login"
                    onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-1px)';
                      e.target.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <MdAdminPanelSettings style={{ fontSize: '1.2rem' }} />
                    Admin
                  </Nav.Link>
                </>
              )}

              {/* Admin Links */}
              {userInfo && userInfo.isAdmin && (
                <NavDropdown 
                  title={
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} title="Admin Panel">
                      <MdAdminPanelSettings style={{ fontSize: '1.5rem', color: '#fde047' }} />
                    </span>
                  }
                  id='adminmenu' 
                  style={{ color: 'white' }}
                  className="professional-dropdown admin-dropdown"
                >
                  <NavDropdown.Item as={Link} to='/admin/dashboard' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MdDashboard style={{ color: '#f59e0b' }} />
                    Dashboard
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item as={Link} to='/admin/productlist' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BsBoxSeam style={{ color: '#8b5cf6' }} />
                    Products
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to='/admin/orderlist' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaClipboardList style={{ color: '#10b981' }} />
                    Orders
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to='/admin/userlist' style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaUsers style={{ color: '#3b82f6' }} />
                    Users
                  </NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
