const express = require('express');
const Stripe = require('stripe');

const router = express.Router();
// Use a placeholder key if none provided
const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

// @route   POST /api/payments/create-payment-intent
// @desc    Create a stripe payment intent
// @access  Public (should ideally be private, but assuming frontend passes token to Gateway)
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({ message: 'Amount is required' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    // If using placeholder key, it might fail. Provide a mock fallback for testing
    if (error.type === 'StripeAuthenticationError') {
      console.warn("Stripe auth failed due to placeholder key. Sending mock client secret.");
      return res.json({
        clientSecret: 'mock_client_secret_for_testing',
        mocked: true
      });
    }
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/payments/config
// @desc    Send Stripe publishable key
router.get('/config', (req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder'
  });
});

module.exports = router;
