import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ReceiptText, LogOut, User, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-slate-900 tracking-tight">
              FinanceDash
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors">
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </Link>
              {user.role !== 'viewer' && (
                <Link to="/transactions" className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors">
                  <ReceiptText size={18} />
                  <span>Transactions</span>
                </Link>
              )}
              {user.role === 'admin' && (
                <Link to="/users" className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors">
                  <Shield size={18} />
                  <span>Users</span>
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-slate-600 px-3 py-1 rounded-full bg-slate-50 border border-slate-100">
              <User size={16} />
              <span className="text-sm font-medium">{user.name} ({user.role})</span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
