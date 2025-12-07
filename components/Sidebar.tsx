import React from 'react';
import { LayoutDashboard, MessageSquare, Image as ImageIcon, BarChart3, Grid, Settings, LogOut } from 'lucide-react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { id: AppView.CHAT, label: 'Nexus Chat', icon: MessageSquare },
    { id: AppView.VISION, label: 'Vision Studio', icon: ImageIcon },
    { id: AppView.DATA, label: 'Live Analytics', icon: BarChart3 },
    { id: AppView.MARKETPLACE, label: 'Features Grid', icon: Grid },
  ];

  return (
    <div className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 h-screen sticky top-0">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">N</span>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          NexusOS
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.15)] border border-blue-600/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors w-full">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <div className="mt-4 flex items-center space-x-3 px-4 py-2 bg-slate-950 rounded-lg border border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500"></div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">Pro User</p>
            <p className="text-xs text-slate-500 truncate">nexus@2025.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;