const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 8000;

app.use(cors());
app.use(morgan('dev'));

// Proxy middleware options
const userProxyOptions = { target: 'http://127.0.0.1:8001', changeOrigin: true };
const productProxyOptions = { target: 'http://127.0.0.1:8002', changeOrigin: true };
const orderProxyOptions = { target: 'http://127.0.0.1:8003', changeOrigin: true };
const paymentProxyOptions = { target: 'http://127.0.0.1:8004', changeOrigin: true };
const notificationProxyOptions = { target: 'http://127.0.0.1:8005', changeOrigin: true };

// Routes
app.use('/api/users', createProxyMiddleware(userProxyOptions));
app.use('/api/products', createProxyMiddleware(productProxyOptions));
app.use('/api/orders', createProxyMiddleware(orderProxyOptions));
app.use('/api/payments', createProxyMiddleware(paymentProxyOptions));
app.use('/api/notifications', createProxyMiddleware(notificationProxyOptions));

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'API Gateway is running' });
});

app.listen(PORT, () => {
    console.log(`API Gateway is running on port ${PORT}`);
});
