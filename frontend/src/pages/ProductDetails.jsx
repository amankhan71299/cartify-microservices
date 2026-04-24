import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} className="details-image" />
      <div className="details-info">
        <h1>{product.name}</h1>
        <hr />
        <div className="details-price">${product.price}</div>
        <p className="details-desc">{product.description}</p>
        
        {product.countInStock > 0 ? (
          <div className="details-action">
            <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {[...Array(product.countInStock).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
            <button className="btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        ) : (
          <p style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Out of Stock</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
