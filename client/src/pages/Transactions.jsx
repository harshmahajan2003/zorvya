import React, { useState, useEffect } from 'react';
import { getTransactions, createTransaction, deleteTransaction } from '../services/api';
import { Plus, Trash2, Filter, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TransactionModal from '../components/TransactionModal';

const Transactions = () => {
  const [list, setList] = useState([]);
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('expense');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { user } = useAuth();

  useEffect(() => {
    fetchTransactions();
  }, [category, type]);

  const fetchTransactions = async () => {
    try {
      const res = await getTransactions({ category, type, page, limit: 10 });
      setList(res.data.data);
      // Assuming backend returns pagination info. If not, I'll handle it nicely.
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenModal = (mode) => {
    setModalMode(mode);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      try {
        await deleteTransaction(id);
        fetchTransactions();
      } catch (err) {
        alert(err.response?.data?.message || 'Error deleting transaction');
      }
    }
  };

  const filteredList = list.filter(t => t.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Transactions</h1>
          <p className="text-sm text-slate-500">
            {user.role === 'admin' ? 'Manage your financial records' : 'Browse financial history'}
          </p>
        </div>
        {user.role === 'admin' && (
          <div className="flex gap-3">
            <button 
              onClick={() => handleOpenModal('income')}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 shadow-sm"
            >
              <Plus size={18} /> Add Income
            </button>
            <button 
              onClick={() => handleOpenModal('expense')}
              className="bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 transition-colors flex items-center gap-2 shadow-sm"
            >
              <Plus size={18} /> Add Expense
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search categories..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-0 rounded-md focus:ring-2 focus:ring-slate-900"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select 
          className="bg-slate-50 border-0 rounded-md py-2 px-4 focus:ring-2 focus:ring-slate-900"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="premium-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Type</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
              {user.role === 'admin' && <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredList.map((t) => (
              <tr key={t._id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm text-slate-600">{new Date(t.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{t.category}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${t.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                    {t.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900">₹{t.amount.toLocaleString()}</td>
                {user.role === 'admin' && (
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(t._id)} className="text-slate-400 hover:text-rose-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
        <p className="text-sm text-slate-500">Showing {list.length} results</p>
        <div className="flex gap-2">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-3 py-1 border border-slate-200 rounded disabled:opacity-50 hover:bg-slate-50 transition-colors"
          >
            Previous
          </button>
          <button 
            onClick={() => setPage(p => p + 1)}
            className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 transition-colors"
          >
            Next
          </button>
        </div>
      </div>

      <TransactionModal 
        show={showModal} 
        onClose={() => setShowModal(false)} 
        onSuccess={fetchTransactions}
        initialType={modalMode}
      />
    </div>
  );
};

export default Transactions;
