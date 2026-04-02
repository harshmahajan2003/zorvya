const express = require('express');
const {
  getStats,
  getCategoryStats,
  getTrends,
  getRecentTransactions,
} = require('../controllers/dashboard');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/stats', getStats);
router.get('/category-stats', getCategoryStats);
router.get('/trends', getTrends);
router.get('/recent', getRecentTransactions);

module.exports = router;
