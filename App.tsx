import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatModule from './components/ChatModule';
import VisionModule from './components/VisionModule';
import DataModule from './components/DataModule';
import GridModule from './components/GridModule';
import { AppView } from './types';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case AppView.CHAT:
        return <ChatModule />;
      case AppView.VISION:
        return <VisionModule />;
      case AppView.DATA:
        return <DataModule />;
      case AppView.MARKETPLACE:
        return <GridModule />;
      case AppView.DASHBOARD:
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
            <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                <h1 className="relative text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 tracking-tighter">
                NEXUS<span className="text-blue-500">.</span>OS
                </h1>
            </div>
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl font-light">
              The operating system for the AGI era. <br/>
              <span className="text-blue-400">Gemini 2.5 Inside.</span>
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-12 px-4">
               <div 
                 onClick={() => setCurrentView(AppView.CHAT)}
                 className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/50 hover:bg-slate-800 transition-all cursor-pointer text-left"
                >
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">💬</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Neural Chat</h3>
                  <p className="text-slate-400 text-sm">Streaming conversations with persistent context and code execution awareness.</p>
               </div>

               <div 
                 onClick={() => setCurrentView(AppView.VISION)}
                 className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-purple-500/50 hover:bg-slate-800 transition-all cursor-pointer text-left"
                >
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">👁️</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Vision Studio</h3>
                  <p className="text-slate-400 text-sm">Generate high-fidelity assets using the Flash Image model in real-time.</p>
               </div>

               <div 
                 onClick={() => setCurrentView(AppView.DATA)}
                 className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-emerald-500/50 hover:bg-slate-800 transition-all cursor-pointer text-left"
                >
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📊</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Live Data</h3>
                  <p className="text-slate-400 text-sm">Structured JSON generation visualized instantly on interactive dashboards.</p>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-950/90 z-50 md:hidden flex flex-col p-4">
             <div className="flex justify-end mb-4">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white">✕</button>
             </div>
             {/* Re-use sidebar logic roughly for mobile or just simple buttons */}
             <div className="space-y-4">
                {Object.values(AppView).map((view) => (
                    <button 
                        key={view}
                        onClick={() => { setCurrentView(view); setIsMobileMenuOpen(false); }}
                        className="w-full text-left p-4 bg-slate-900 rounded-xl text-white font-bold"
                    >
                        {view}
                    </button>
                ))}
             </div>
        </div>
      )}

      <Sidebar currentView={currentView} onChangeView={setCurrentView} />

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950">
            <span className="font-bold text-xl">NexusOS</span>
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
                <Menu />
            </button>
        </div>

        <div className="flex-1 p-4 md:p-8 overflow-hidden relative">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative h-full z-10">
                {renderContent()}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;