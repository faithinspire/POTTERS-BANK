const express = require('express');
const {
  getBranches,
  getBranch,
  createBranch,
  updateBranch,
  deleteBranch,
  getBranchAnalytics,
} = require('../controllers/branches');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getBranches)
  .post(protect, authorize('admin'), createBranch);

router
  .route('/:id')
  .get(protect, getBranch)
  .put(protect, authorize('admin'), updateBranch)
  .delete(protect, authorize('admin'), deleteBranch);

router.get('/:id/analytics', protect, getBranchAnalytics);

module.exports = router;