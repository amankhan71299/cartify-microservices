import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [view, setView] = useState('products'); // 'products' or 'orders'

  // Product form state
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [category, setCategory] = useState('Clothes');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/login');
    } else {
      fetchProducts();
      fetchOrders();
    }
  }, [user, navigate]);

  const config = {
    headers: { Authorization: `Bearer ${user?.token}` }
  };

  const fetchProducts = async () => {
    const { data } = await axios.get('/api/products');
    setProducts(data);
  };

  const fetchOrders = async () => {
    const { data } = await axios.get('/api/orders', config);
    setOrders(data);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);
    formData.append('countInStock', countInStock);
    formData.append('category', category);
    if (image) formData.append('image', image);

    try {
      if (editingId) {
        await axios.put(`/api/products/${editingId}`, formData, config);
        setEditingId(null);
      } else {
        await axios.post('/api/products', formData, config);
      }
      resetForm();
      fetchProducts();
      alert('Product saved successfully');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setCountInStock(product.countInStock);
    setCategory(product.category || 'Clothes');
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure?')) {
      await axios.delete(`/api/products/${id}`, config);
      fetchProducts();
    }
  };

  const deliverOrder = async (id) => {
    await axios.put(`/api/orders/${id}/deliver`, {}, config);
    fetchOrders();
  };

  const resetForm = () => {
    setName(''); setPrice(0); setImage(null); setDescription(''); setCountInStock(0); setCategory('Clothes'); setEditingId(null);
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <button className={`btn ${view === 'products' ? '' : 'btn-secondary'}`} onClick={() => setView('products')}>
          Manage Products
        </button>
        <button className={`btn ${view === 'orders' ? '' : 'btn-secondary'}`} onClick={() => setView('orders')}>
          Manage Orders
        </button>
      </div>

      {view === 'products' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
          <div className="form-container" style={{ margin: 0, height: 'fit-content' }}>
            <h2>{editingId ? 'Edit Product' : 'Add Product'}</h2>
            <form onSubmit={handleProductSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Count In Stock</label>
                <input type="number" value={countInStock} onChange={e => setCountInStock(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
                  <option value="Clothes">Clothes</option>
                  <option value="Watches">Watches</option>
                  <option value="Kitchen">Kitchen</option>
                </select>
              </div>
              <div className="form-group">
                <label>Image</label>
                <input type="file" onChange={e => setImage(e.target.files[0])} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} required />
              </div>
              <button className="btn" type="submit">Save</button>
              {editingId && <button className="btn btn-secondary" style={{marginLeft:'10px'}} onClick={resetForm} type="button">Cancel</button>}
            </form>
          </div>

          <div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>PRICE</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id}>
                    <td>{product._id}</td>
                    <td>{product.name}</td>
                    <td>${product.price}</td>
                    <td>
                      <button className="btn" style={{padding:'5px 10px', fontSize:'0.8rem'}} onClick={() => editProduct(product)}>Edit</button>
                      <button className="btn btn-danger" style={{padding:'5px 10px', fontSize:'0.8rem', marginLeft:'5px'}} onClick={() => deleteProduct(product._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'orders' && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>USER</th>
              <th>DATE</th>
              <th>TOTAL</th>
              <th>PAID</th>
              <th>DELIVERED</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.user}</td>
                <td>{order.createdAt.substring(0, 10)}</td>
                <td>${order.totalPrice}</td>
                <td>{order.isPaid ? order.paidAt.substring(0, 10) : '❌'}</td>
                <td>{order.isDelivered ? order.deliveredAt.substring(0, 10) : '❌'}</td>
                <td>
                  {!order.isDelivered && (
                    <button className="btn" style={{padding:'5px 10px', fontSize:'0.8rem'}} onClick={() => deliverOrder(order._id)}>Mark Delivered</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
