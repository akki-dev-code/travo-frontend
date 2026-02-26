
import React from 'react';
import { 
  LayoutDashboard, 
  Compass, 
  Map as MapIcon, 
  MessageSquare, 
  Bell, 
  Settings as SettingsIcon, 
  User as UserIcon,
  LogOut,
  PlusCircle,
  PlaneTakeoff,
  Search,
  Moon,
  Sun,
  Menu
} from 'lucide-react';
import { AppView } from '../types';
import ThemeToggle from './themeToggle';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  navigate: (view: AppView) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, navigate, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'my-trips', label: 'My Trips', icon: MapIcon, badge: 3 },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'activity', label: 'Activity', icon: Bell, badge: 1 },
  ];

  const settingItems = [
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white dark:bg-surface-darker border-r border-slate-200 dark:border-slate-800 w-full p-4">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 mb-10 cursor-pointer" onClick={() => navigate('dashboard')}>
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
          <PlaneTakeoff className="text-white" size={24} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Travo</h1>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</p>
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                navigate(item.id as AppView);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl font-medium transition-all ${
                isActive 
                  ? 'bg-primary/10 text-primary font-semibold' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-primary'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-6 pb-2">
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Account</p>
        </div>
        {settingItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                navigate(item.id as AppView);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl font-medium transition-all ${
                isActive 
                  ? 'bg-primary/10 text-primary font-semibold' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-primary'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={onLogout}
          className="flex items-center gap-4 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl font-medium transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 h-full">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 h-full animate-slide-in-left">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Navbar */}
        <header className="flex-none h-20 px-4 md:px-8 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-40">
          <button 
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-lg"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex-1 max-w-xl mx-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                className="w-full h-11 pl-12 pr-4 bg-slate-100 dark:bg-surface-dark border-none rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-primary transition-all" 
                placeholder="Find destinations, travelers, or trips..." 
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="w-10 h-10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
            </button>
            <button className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-primary/25 transition-all" onClick={() => navigate('create-trip')}>
              <PlusCircle size={18} />
              <span>New Trip</span>
            </button>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-2 hidden sm:block"></div>
            <ThemeToggle />
            <button onClick={() => navigate('profile')} className="flex items-center gap-3 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-surface-dark transition-all">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXD-YGCz-UVg_QnfqZTQVQjdlbP3hnj7g3fh-s5XN85PyOVflI9_iKwsKJ43OeAkgY7sjIy2wRXHst4xXNQHmS2iDCf4I7T9iqejfOWrMuuGHM5d5nAKIhsppCwakypPyBK-dOY9XSIKfx5ApAXsnsLh33DOYNVnR190ZsWt3HZhU7zwt8p4KB1V4NvxFKbFIfCUm91SBftkbTRpgAV-h1YxrMzI32oENuaLCshEKJjBBYo_W3mZmHYxKt60M-ToOvTCZoH6FmJioo" 
                className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/20" 
                alt="Profile"
              />
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-background-dark p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
