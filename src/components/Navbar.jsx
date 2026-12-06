import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bell, Wallet, LogOut, Menu, X, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, notifications, unreadCount, markAllRead } = useAuth();
  const [showNotifs, setShowNotifs] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition px-3 py-1.5 rounded-lg ${
      isActive ? 'text-sky-600 bg-sky-50 font-semibold' : 'text-slate-600 hover:text-sky-600'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-sky-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Sahulat<span className="text-sky-500">.</span>
          </span>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/services" className={navLinkClass}>Services</NavLink>
          <NavLink to="/jobs" className={navLinkClass}>Jobs</NavLink>
          {user && (
            <NavLink to="/dashboard" className={navLinkClass}>
              {user.role === 'admin' ? 'Admin Panel' : user.role === 'provider' ? 'Provider Console' : 'Dashboard'}
            </NavLink>
          )}
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              {/* Wallet Balance Pill */}
              <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-200 text-sky-800 px-3 py-1.5 rounded-full text-xs font-semibold">
                <Wallet className="w-3.5 h-3.5 text-sky-600" />
                <span>PKR {user.walletBalance?.toLocaleString() || 0}</span>
              </div>

              {/* Live Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifs(!showNotifs)}
                  className="relative p-2 rounded-full bg-slate-50 hover:bg-sky-50 text-slate-700 border border-slate-200 transition cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-sky-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifs && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-sky-100 p-4 z-50">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-800">Notifications</span>
                      <button
                        onClick={markAllRead}
                        className="text-xs text-sky-600 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle className="w-3 h-3" /> Mark all read
                      </button>
                    </div>
                    <div className="max-h-60 overflow-y-auto space-y-2">
                      {notifications.length === 0 ? (
                        <p className="text-xs text-slate-400 text-center py-4">No notifications yet.</p>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n._id}
                            className={`p-2.5 rounded-xl text-xs ${
                              n.isRead ? 'bg-slate-50 text-slate-600' : 'bg-sky-50 text-slate-900 border border-sky-100'
                            }`}
                          >
                            <p className="font-semibold">{n.title}</p>
                            <p className="text-slate-500 mt-0.5">{n.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Role Badge & Logout */}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-800 leading-none">{user.name}</p>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-sky-600">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm font-semibold text-slate-700 hover:text-sky-600 px-3 py-2"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-sky-500/25 transition"
              >
                Get Started →
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-sky-100 px-4 py-3 space-y-2">
          <NavLink to="/" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">Home</NavLink>
          <NavLink to="/services" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">Services</NavLink>
          <NavLink to="/jobs" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">Jobs</NavLink>
          {user && (
            <NavLink to="/dashboard" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium text-sky-600">
              Dashboard
            </NavLink>
          )}
          <NavLink to="/contact" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">Contact</NavLink>
          {!user ? (
            <Link to="/login" onClick={() => setMobileOpen(false)} className="block w-full text-center bg-sky-500 text-white py-2 rounded-full text-sm font-semibold">
              Sign In
            </Link>
          ) : (
            <button onClick={handleLogout} className="w-full text-left text-sm text-red-600 py-1.5 font-semibold">
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}
