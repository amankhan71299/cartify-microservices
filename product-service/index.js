const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 8002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce_products';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Product Service: Connected to MongoDB'))
  .catch(err => console.error('Product Service: MongoDB connection error:', err));

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Make uploads folder static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/', productRoutes);

app.listen(PORT, () => {
  console.log(`Product Service is running on port ${PORT}`);
});
