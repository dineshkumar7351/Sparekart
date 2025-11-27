import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { HiOutlineSearch } from 'react-icons/hi';
import { FaSearch } from 'react-icons/fa';

const SearchBox = () => {
  const navigate = useNavigate();
  const { keyword: urlKeyword } = useParams();

  // FIX: uncontrolled input - urlKeyword may be undefined
  const [keyword, setKeyword] = useState(urlKeyword || '');

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword) {
      navigate(`/search/${keyword.trim()}`);
      setKeyword('');
    } else {
      navigate('/');
    }
  };

  return (
    <Form onSubmit={submitHandler} className='d-flex professional-search'>
      <InputGroup className="search-input-group">
        <Form.Control
          type='text'
          name='q'
          onChange={(e) => setKeyword(e.target.value)}
          value={keyword}
          placeholder='Search Spare Parts...'
          className='search-input'
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRight: 'none',
            borderRadius: '25px 0 0 25px',
            padding: '0.6rem 1rem',
            color: '#1f2937',
            fontWeight: '500',
            fontSize: '0.95rem'
          }}
        />
        <Button 
          type='submit' 
          className='search-button'
          title="Search Products"
          style={{
            background: '#10b981',
            border: '2px solid #10b981',
            borderLeft: 'none',
            borderRadius: '0 25px 25px 0',
            padding: '0.6rem 1rem',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '50px'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#059669';
            e.target.style.borderColor = '#059669';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#10b981';
            e.target.style.borderColor = '#10b981';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          <FaSearch style={{ fontSize: '1rem' }} />
        </Button>
      </InputGroup>
    </Form>
  );
};

export default SearchBox;
