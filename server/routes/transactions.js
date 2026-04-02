const express = require('express');
const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transactions');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getTransactions)
  .post(authorize('admin'), createTransaction);

router
  .route('/:id')
  .put(authorize('admin'), updateTransaction)
  .delete(authorize('admin'), deleteTransaction);

module.exports = router;
