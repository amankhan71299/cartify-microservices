import { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const location = useLocation();
  const keyword = new URLSearchParams(location.search).get('keyword') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/products?keyword=${keyword}`);
        setProducts(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword]);

  const renderProductGrid = (productList, title) => (
    <div style={{ marginBottom: '40px' }}>
      <h3 style={{ borderBottom: '2px solid var(--primary-color)', paddingBottom: '10px', marginBottom: '20px' }}>{title}</h3>
      <div className="product-grid">
        {productList.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
        {productList.length === 0 && <p style={{ color: 'var(--text-light)' }}>No products found in this category.</p>}
      </div>
    </div>
  );

  return (
    <div>
      {keyword ? <h2>Search Results for "{keyword}"</h2> : <h2>Welcome to Cartify</h2>}
      
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : keyword ? (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
          {products.length === 0 && <p>No products found.</p>}
        </div>
      ) : (
        <div>
          {renderProductGrid(products.filter(p => p.category === 'Clothes'), 'Clothes')}
          {renderProductGrid(products.filter(p => p.category === 'Watches'), 'Watches')}
          {renderProductGrid(products.filter(p => p.category === 'Kitchen'), 'Kitchen')}
        </div>
      )}
    </div>
  );
};

export default Home;
