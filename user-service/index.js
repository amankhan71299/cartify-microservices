const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 8001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce_users';

mongoose.connect(MONGO_URI)
  .then(() => console.log('User Service: Connected to MongoDB'))
  .catch(err => console.error('User Service: MongoDB connection error:', err));

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/', userRoutes);

app.listen(PORT, () => {
  console.log(`User Service is running on port ${PORT}`);
});
