import { Table, Button, Row, Col } from 'react-bootstrap';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { Link, useParams } from 'react-router-dom';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import Paginate from '../../components/Paginate';
import {
  useGetProductsQuery,
  useDeleteProductMutation,
  useCreateProductMutation,
} from '../../slices/productsApiSlice';
import { toast } from 'react-toastify';

const ProductListScreen = () => {
  const { pageNumber } = useParams();

  const { data, isLoading, error, refetch } = useGetProductsQuery({
    pageNumber,
  });

  const [deleteProduct, { isLoading: loadingDelete }] =
    useDeleteProductMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure')) {
      try {
        await deleteProduct(id);
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  const [createProduct, { isLoading: loadingCreate }] =
    useCreateProductMutation();

  const createProductHandler = async () => {
    if (window.confirm('Are you sure you want to create a new product?')) {
      try {
        await createProduct();
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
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
          <Row className='align-items-center'>
            <Col>
              <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: '800' }}>🛍️ Product Management</h1>
              <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9, fontSize: '1.1rem' }}>Manage your product inventory</p>
            </Col>
            <Col className='text-end'>
              <Button 
                onClick={createProductHandler}
                style={{
                  background: 'white',
                  color: '#6366f1',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: '700',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
                }}
                disabled={loadingCreate}
              >
                <FaPlus style={{ marginRight: '0.5rem' }} /> Create Product
              </Button>
            </Col>
          </Row>
        </div>

        {/* Loading States */}
        {loadingCreate && <div style={{ marginBottom: '1rem' }}><Loader /></div>}
        {loadingDelete && <div style={{ marginBottom: '1rem' }}><Loader /></div>}
        
        {/* Content */}
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Message variant='danger'>{error.data.message}</Message>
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
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>ID</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>PRODUCT</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>PRICE</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>CATEGORY</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>BRAND</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem', textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {data.products.map((product, index) => (
                  <tr key={product._id} style={{
                    borderBottom: index === data.products.length - 1 ? 'none' : '1px solid #f1f5f9',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#fafbff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}>
                    <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#64748b' }}>
                      {product._id.substring(0, 8)}...
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img 
                          src={product.image} 
                          alt={product.name}
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            objectFit: 'cover',
                            border: '2px solid #e5e7eb'
                          }}
                        />
                        <span style={{ fontWeight: '600', color: '#1e293b' }}>{product.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: '700', color: '#059669', fontSize: '1rem' }}>₹{product.price}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        background: 'linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 100%)',
                        color: '#6b21a8',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {product.category}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', color: '#475569', fontWeight: '500' }}>{product.brand}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <Button
                        as={Link}
                        to={`/admin/product/${product._id}/edit`}
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.5rem',
                          marginRight: '0.5rem',
                          width: '40px',
                          height: '40px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <FaEdit />
                      </Button>
                      <Button
                        onClick={() => deleteHandler(product._id)}
                        style={{
                          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.5rem',
                          width: '40px',
                          height: '40px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            
            {/* Pagination */}
            <div style={{ padding: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
              <Paginate pages={data.pages} page={data.page} isAdmin={true} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListScreen;
