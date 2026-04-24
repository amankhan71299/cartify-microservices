const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const paymentRoutes = require('./routes/paymentRoutes');

const app = express();
const PORT = process.env.PORT || 8004;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/', paymentRoutes);

app.listen(PORT, () => {
  console.log(`Payment Service is running on port ${PORT}`);
});
