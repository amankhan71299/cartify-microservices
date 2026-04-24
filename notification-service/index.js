const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const notificationRoutes = require('./routes/notificationRoutes');

const app = express();
const PORT = process.env.PORT || 8005;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// For internal API call logic (since API gateway routes everything starting with /api/notifications)
// But our internal call from Order Service was to http://127.0.0.1:8005/
// So I will mount the routes on both '/' and '/api/notifications' to handle direct and gateway proxy
app.use('/', notificationRoutes);
app.use('/api/notifications', notificationRoutes);

app.listen(PORT, () => {
  console.log(`Notification Service is running on port ${PORT}`);
});
