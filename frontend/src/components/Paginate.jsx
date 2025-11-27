import { Pagination } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Paginate = ({ pages, page, isAdmin = false, keyword = '' }) => {
  const navigate = useNavigate();

  const handlePageClick = (pageNum, e) => {
    e.preventDefault();
    const targetPath = !isAdmin
      ? keyword
        ? `/search/${keyword}/page/${pageNum}`
        : `/page/${pageNum}`
      : `/admin/productlist/${pageNum}`;
    
    console.log('Navigating to:', targetPath);
    navigate(targetPath);
  };

  return (
    pages > 1 && (
      <div className="pagination-wrapper">
        <Pagination className="custom-pagination">
          {[...Array(pages).keys()].map((x) => (
            <Pagination.Item
              key={x + 1}
              active={x + 1 === page}
              onClick={(e) => handlePageClick(x + 1, e)}
              style={{ cursor: 'pointer' }}
            >
              {x + 1}
            </Pagination.Item>
          ))}
        </Pagination>
      </div>
    )
  );
};

export default Paginate;
