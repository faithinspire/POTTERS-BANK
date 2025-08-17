const express = require('express');
const {
  getLoans,
  getLoan,
  createLoan,
  updateLoan,
  approveLoan,
} = require('../controllers/loans');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getLoans)
  .post(protect, createLoan);

router
  .route('/:id')
  .get(protect, getLoan)
  .put(protect, updateLoan);

router.put('/:id/approval', protect, authorize('admin', 'sub-admin'), approveLoan);

module.exports = router;