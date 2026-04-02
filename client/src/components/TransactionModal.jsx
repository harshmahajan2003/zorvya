import React, { useState } from 'react';
import { X } from 'lucide-react';
import { createTransaction } from '../services/api';

const TransactionModal = ({ show, onClose, onSuccess, initialType = 'expense' }) => {
  const [formData, setFormData] = useState({
    amount: '',
    type: initialType,
    category: '',
    notes: '',
    date: new Date().toISOString().split('T')[0]
  });

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTransaction(formData);
      onSuccess();
      onClose();
      setFormData({ amount: '', type: initialType, category: '', notes: '', date: new Date().toISOString().split('T')[0] });
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating transaction');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative">
        <button onClick={onClose} className="absolute right-6 top-6 text-slate-400 hover:text-slate-600">
          <X size={20} />
        </button>
        
        <h2 className="text-xl font-bold text-slate-900 mb-6">Record {formData.type === 'income' ? 'Income' : 'Expense'}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Amount (₹)</label>
            <input 
              type="number" 
              required 
              autoFocus
              className="w-full px-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-slate-900 text-lg font-bold"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            />
          </div>
          
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Type</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-slate-900"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="income">Income (+)</option>
                <option value="expense">Expense (-)</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Date</label>
              <input 
                type="date" 
                required 
                className="w-full px-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-slate-900"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Category</label>
            <input 
              type="text" 
              required 
              placeholder="e.g. Salary, Rent, Food"
              className="w-full px-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-slate-900"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Notes</label>
            <textarea 
              placeholder="Optional details..."
              className="w-full px-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-slate-900 min-h-[80px]"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98]">
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
