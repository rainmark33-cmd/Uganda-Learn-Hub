
import React from 'react';
import { Home, Search, BookOpen, User, Menu, Heart } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0 md:pl-20">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center font-black text-black shadow-md rotate-3">U</div>
          <h1 className="font-black text-lg text-gray-800 tracking-tight">LearnHub Uganda</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <Menu className="w-6 h-6 text-gray-600" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-screen-md mx-auto p-4 min-h-[calc(100vh-130px)] flex flex-col">
          <div className="flex-1">
            {children}
          </div>
          
          {/* Footer Section */}
          <footer className="mt-12 mb-8 text-center space-y-2 pb-8">
            <div className="flex items-center justify-center gap-2 text-gray-400 font-black text-[10px] uppercase tracking-[0.2em]">
              <span>Powered by</span>
              <span className="text-yellow-600">DVC Foundation</span>
            </div>
            <div className="text-[9px] text-gray-300 font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <span>© 2026 LearnHub Uganda</span>
              <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
              <span>All rights reserved</span>
            </div>
            <div className="flex justify-center mt-4 opacity-20">
               <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </div>
          </footer>
        </div>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 py-2 flex justify-between safe-bottom md:flex-col md:top-0 md:bottom-0 md:w-20 md:border-r md:border-t-0 md:justify-start md:pt-10 md:gap-8 shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.05)]">
        {[
          { id: 'home', icon: Home, label: 'Hub' },
          { id: 'courses', icon: BookOpen, label: 'Progress' },
          { id: 'search', icon: Search, label: 'Discover' },
          { id: 'profile', icon: User, label: 'Account' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 ${
              activeTab === item.id 
                ? 'text-yellow-600 bg-yellow-400/10 scale-110' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}`} />
            <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
