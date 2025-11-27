import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { FaTrash, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import {
  useDeleteUserMutation,
  useGetUsersQuery,
} from '../../slices/usersApiSlice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const UserListScreen = () => {
  const { data: users, refetch, isLoading, error } = useGetUsersQuery();

  const [deleteUser] = useDeleteUserMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure')) {
      try {
        await deleteUser(id);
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
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: '800' }}>👥 User Management</h1>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9, fontSize: '1.1rem' }}>Manage user accounts and permissions</p>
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
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>ID</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>USER</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>EMAIL</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem', textAlign: 'center' }}>ADMIN</th>
                  <th style={{ padding: '1rem', fontWeight: '700', color: '#1e293b', fontSize: '0.9rem', textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id} style={{
                    borderBottom: index === users.length - 1 ? 'none' : '1px solid #f1f5f9',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#fafbff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}>
                    <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#64748b' }}>
                      {user._id.substring(0, 8)}...
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: '700',
                          fontSize: '1.2rem'
                        }}>
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: '#1e293b' }}>{user.name}</div>
                          {user.isAdmin && (
                            <span style={{
                              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                              color: '#92400e',
                              padding: '0.125rem 0.5rem',
                              borderRadius: '8px',
                              fontSize: '0.7rem',
                              fontWeight: '600'
                            }}>
                              ADMIN
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <a href={`mailto:${user.email}`} style={{
                        color: '#6366f1',
                        textDecoration: 'none',
                        fontWeight: '500'
                      }}>
                        {user.email}
                      </a>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {user.isAdmin ? (
                        <div style={{
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          color: 'white',
                          padding: '0.5rem',
                          borderRadius: '50%',
                          width: '32px',
                          height: '32px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto'
                        }}>
                          <FaCheck />
                        </div>
                      ) : (
                        <div style={{
                          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                          color: 'white',
                          padding: '0.5rem',
                          borderRadius: '50%',
                          width: '32px',
                          height: '32px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto'
                        }}>
                          <FaTimes />
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {!user.isAdmin ? (
                        <div>
                          <Button
                            as={Link}
                            to={`/admin/user/${user._id}/edit`}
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
                            onClick={() => deleteHandler(user._id)}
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
                        </div>
                      ) : (
                        <span style={{ color: '#64748b', fontSize: '0.9rem', fontStyle: 'italic' }}>Protected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserListScreen;
