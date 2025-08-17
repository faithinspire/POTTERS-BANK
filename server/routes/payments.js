const express = require('express');
const {
  getPayments,
  getPayment,
  createPayment,
  getLoanPayments,
  getPaymentSummary,
} = require('../controllers/payments');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router({ mergeParams: true });

router
  .route('/')
  .get(protect, getPayments)
  .post(protect, createPayment);

router.get('/summary', protect, getPaymentSummary);

router.get('/:id', protect, getPayment);

module.exports = router;