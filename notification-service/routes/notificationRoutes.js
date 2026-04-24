const express = require('express');

const router = express.Router();

// @route   POST /api/notifications
// @desc    Simulate sending notification
// @access  Internal
router.post('/', (req, res) => {
  const { type, orderId, user, total } = req.body;

  console.log('--- NOTIFICATION SERVICE ---');
  if (type === 'ORDER_CREATED') {
    console.log(`Email Sent: Order ${orderId} created successfully for user ${user}. Total: $${total}`);
  } else if (type === 'ORDER_PAID') {
    console.log(`Email Sent: Order ${orderId} has been PAID. Total: $${total}`);
  } else {
    console.log(`Unknown notification type received: ${type}`);
  }
  console.log('----------------------------');

  res.json({ message: 'Notification simulated successfully' });
});

module.exports = router;
