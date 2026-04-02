const Transaction = require('../models/Transaction');

const getDashboardStats = async () => {
  const stats = await Transaction.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: null,
        totalIncome: { $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] } },
        totalExpenses: { $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] } },
      },
    },
  ]);
  const result = stats[0] || { totalIncome: 0, totalExpenses: 0 };
  result.netBalance = result.totalIncome - result.totalExpenses;
  return result;
};

const getCategoryStats = async () => {
  return await Transaction.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { total: -1 } },
  ]);
};

const getTrends = async () => {
  return await Transaction.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);
};

module.exports = {
  getDashboardStats,
  getCategoryStats,
  getTrends,
};
