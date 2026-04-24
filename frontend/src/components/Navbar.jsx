import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/?keyword=${keyword}`);
    } else {
      navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        Cart<span>ify</span>
      </Link>

      <form className="nav-search" onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="Search products..." 
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="nav-links">
        {user ? (
          <div className="nav-link">
            <small>Hello, {user.name}</small>
            <span style={{cursor: 'pointer'}} onClick={handleLogout}>Sign Out</span>
          </div>
        ) : (
          <Link to="/login" className="nav-link">
            <small>Hello, sign in</small>
            <span>Accounts & Lists</span>
          </Link>
        )}

        {user && user.isAdmin && (
          <Link to="/admin" className="nav-link">
            <small>Admin</small>
            <span>Dashboard</span>
          </Link>
        )}

        <Link to="/cart" className="nav-cart">
          🛒 Cart ({cartItems.reduce((acc, item) => acc + item.qty, 0)})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
