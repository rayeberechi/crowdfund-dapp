import React, { useState, useEffect } from "react";
import { LayoutDashboard, Compass, PlusCircle, History, LogOut } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { disconnectWallet, account } = useWeb3();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Explore', icon: Compass, path: '/explore' },
    { name: 'Create Campaign', icon: PlusCircle, path: '/create' },
    { name: 'My Donations', icon: History, path: '/donations' },
  ];

  const handleDisconnect = () => {
    disconnectWallet();
    navigate('/');
  };

  return (
    <div className="w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col fixed left-0 top-0 z-50">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">FiW</div>
        <h1 className="text-xl font-bold text-green-500">Fund<span className="text-white">it</span><span className="text-blue-500">WID</span></h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-blue-600/10 text-blue-500 border-l-4 border-blue-500' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Disconnect Button */}
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={handleDisconnect}
          className="w-full bg-slate-800 hover:bg-red-900/50 hover:text-red-400 text-slate-400 font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 border border-slate-700"
        >
          <LogOut size={18} />
          <span>Disconnect</span>
        </button>
        <div className="text-center mt-2 text-xs text-slate-600 font-mono">
           {account ? `${account.slice(0,6)}...${account.slice(-4)}` : ''}
        </div>
      </div>
    </div>
  );
};

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 font-sans flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};