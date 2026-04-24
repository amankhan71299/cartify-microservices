import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/checkout');
    }
  }, [user, navigate]);

  const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
  };

  const itemsPrice = addDecimals(cartItems.reduce((acc, item) => acc + item.price * item.qty, 0));
  const shippingPrice = addDecimals(itemsPrice > 100 ? 0 : 10);
  const taxPrice = addDecimals(Number((0.15 * itemsPrice).toFixed(2)));
  const totalPrice = (Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice)).toFixed(2);

  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };

      // 1. Create order
      const { data: orderData } = await axios.post(
        '/api/orders',
        {
          orderItems: cartItems,
          shippingAddress: { address, city, postalCode, country },
          paymentMethod: 'Stripe',
          itemsPrice,
          shippingPrice,
          taxPrice,
          totalPrice,
        },
        config
      );

      // 2. Mock payment creation (call payment service)
      const { data: paymentIntent } = await axios.post('/api/payments/create-payment-intent', { amount: totalPrice });
      
      // 3. Update order to paid directly (mocking webhook/frontend stripe confirmation)
      await axios.put(`/api/orders/${orderData._id}/pay`, {
        id: paymentIntent.clientSecret,
        status: 'succeeded',
        update_time: new Date().toISOString(),
        email_address: user.email
      }, config);

      clearCart();
      alert('Order Placed Successfully! Mock payment processed. Check Admin Dashboard or backend logs for details.');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-layout">
      <div className="form-container" style={{ margin: 0, maxWidth: '100%' }}>
        <h2>Shipping Address</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={placeOrder}>
          <div className="form-group">
            <label>Address</label>
            <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="form-group">
            <label>City</label>
            <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Postal Code</label>
            <input type="text" required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} />
          </div>
          <button type="submit" className="btn" disabled={cartItems.length === 0 || loading}>
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </form>
      </div>

      <div className="cart-summary">
        <h2>Order Summary</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Items</span>
          <span>${itemsPrice}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Shipping</span>
          <span>${shippingPrice}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Tax</span>
          <span>${taxPrice}</span>
        </div>
        <hr />
        <div className="cart-summary-total" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Total</span>
          <span>${totalPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
