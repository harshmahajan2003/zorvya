import React, { useState, useEffect } from 'react';
import { getDashboardStats, getTrends, getRecentTransactions, getCategoryStats } from '../services/api';
import { TrendingUp, TrendingDown, Wallet, ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';
import TransactionModal from '../components/TransactionModal';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalIncome: 0, totalExpenses: 0, netBalance: 0 });
  const [trends, setTrends] = useState([]);
  const [recent, setRecent] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('income');
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      const [statsRes, trendsRes, recentRes, catRes] = await Promise.all([
        getDashboardStats(),
        getTrends(),
        getRecentTransactions(),
        getCategoryStats()
      ]);
      setStats(statsRes.data.data);
      setCategories(catRes.data.data);
      setTrends(trendsRes.data.data.map(t => ({
        name: `${t._id.year}-${t._id.month}`,
        amount: t.total,
        type: t._id.type
      })));
      setRecent(recentRes.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (mode) => {
    setModalMode(mode);
    setShowModal(true);
  };

  const Card = ({ title, value, icon: Icon, color }) => (
    <div className="premium-card p-6 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">₹{value.toLocaleString()}</h3>
      </div>
      <div className={`p-3 rounded-full ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex justify-between items-center bg-slate-900 p-8 rounded-2xl text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-400 mt-1">Welcome back, <span className="text-white font-bold">{user.name}</span>! Access Level: <span className="capitalize text-emerald-400">{user.role}</span></p>
        </div>
        {user.role === 'admin' ? (
          <div className="flex gap-3 relative z-10">
            <button 
              onClick={() => handleOpenModal('income')}
              className="bg-emerald-500 text-white px-6 py-3 rounded-xl hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-lg font-bold active:scale-95"
            >
              <Plus size={20} /> Add Income
            </button>
            <button 
              onClick={() => handleOpenModal('expense')}
              className="bg-rose-500 text-white px-6 py-3 rounded-xl hover:bg-rose-400 transition-all flex items-center gap-2 shadow-lg font-bold active:scale-95"
            >
              <Plus size={20} /> Add Expense
            </button>
          </div>
        ) : (
          <div className="bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700 relative z-10">
             <span className="text-xs font-bold uppercase tracking-widest text-slate-400">View-Only Access</span>
          </div>
        )}
        {/* Abstract background element */}
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card 
          title="Total Income" 
          value={stats.totalIncome} 
          icon={TrendingUp} 
          color="bg-emerald-500" 
        />
        <Card 
          title="Total Expenses" 
          value={stats.totalExpenses} 
          icon={TrendingDown} 
          color="bg-rose-500" 
        />
        <Card 
          title="Net Balance" 
          value={stats.netBalance} 
          icon={Wallet} 
          color="bg-slate-900" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="premium-card p-6 h-[400px]">
          <h3 className="text-lg font-bold mb-6">Financial Trends</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" fontSize={12} stroke="#64748b" />
              <YAxis fontSize={12} stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="amount" fill="#0f172a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {user.role !== 'viewer' && (
          <div className="premium-card p-6 h-[400px]">
            <h3 className="text-lg font-bold mb-6">Category Insights</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={categories} 
                  dataKey="total" 
                  nameKey="_id" 
                  cx="50%" 
                  cy="50%" 
                  outerRadius={80} 
                  label
                >
                  {categories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#0f172a', '#10b981', '#f43f5e', '#f59e0b', '#3b82f6'][index % 5]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="premium-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Recent Transactions</h3>
            <Link to="/transactions" className="text-sm text-slate-500 hover:text-slate-900 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {recent.map((t) => (
              <div key={t._id} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                <div>
                  <p className="font-medium text-slate-900">{t.category}</p>
                  <p className="text-sm text-slate-500">{new Date(t.date).toLocaleDateString()}</p>
                </div>
                <p className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TransactionModal 
        show={showModal} 
        onClose={() => setShowModal(false)} 
        onSuccess={fetchData}
        initialType={modalMode}
      />
    </div>
  );
};

export default Dashboard;
