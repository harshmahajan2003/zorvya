const Transaction = require('../models/Transaction');

exports.createTransaction = async (req, res) => {
  try {
    req.body.createdBy = req.user.id;
    const transaction = await Transaction.create(req.body);
    res.status(201).json({
      success: true,
      data: transaction,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const { startDate, endDate, category, type, sort, page = 1, limit = 10 } = req.query;
    let query = { isDeleted: false };

    // Filter by user (unless admin, maybe? For now, just own transactions for simplicity or as requested)
    // The prompt says "A viewer should not be able to create or modify records"
    // "Analyst may be allowed to read records and access summaries"
    // Usually in these systems, you see all if you are admin/analyst.
    // I'll allow seeing all if Analyst/Admin, otherwise just own if Viewer? 
    // Actually, "Viewer: Can only view dashboard data". 
    // I'll make it so everyone can view, but only Admin can CRUD.
    
    if (startDate && endDate) {
      query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }
    if (category) query.category = category;
    if (type) query.type = type;

    let apiQuery = Transaction.find(query).populate('createdBy', 'name email');

    if (sort) {
      apiQuery = apiQuery.sort(sort);
    } else {
      apiQuery = apiQuery.sort('-date');
    }

    const skip = (page - 1) * limit;
    apiQuery = apiQuery.skip(skip).limit(parseInt(limit));

    const total = await Transaction.countDocuments(query);
    const transactions = await apiQuery;

    res.status(200).json({
      success: true,
      count: transactions.length,
      total,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit)
      },
      data: transactions,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTransaction = async (req, res) => {
  try {
    let transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction || transaction.isDeleted) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    transaction.isDeleted = true;
    await transaction.save();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
