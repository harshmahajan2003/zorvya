const Transaction = require('../models/Transaction');
const dashboardService = require('../services/dashboardService');

exports.getStats = async (req, res) => {
  try {
    const data = await dashboardService.getDashboardStats();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCategoryStats = async (req, res) => {
  try {
    const data = await dashboardService.getCategoryStats();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTrends = async (req, res) => {
  try {
    const data = await dashboardService.getTrends();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRecentTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .sort('-date')
      .limit(5)
      .populate('createdBy', 'name');

    res.status(200).json({ success: true, data: transactions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
