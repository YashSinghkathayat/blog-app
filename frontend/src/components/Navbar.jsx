import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PenLine, LogOut, LayoutDashboard, User, Menu, X, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/blogs', label: 'Blogs' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        background: 'rgba(15,15,18,0.85)',
        borderColor: 'var(--card-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
            <BookOpen size={16} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            BlogSpace
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} label={label} active={location.pathname === to} />
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/create"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
              >
                <PenLine size={16} />
                Write
              </Link>
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(v => !v)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-80"
                  style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--text)' }}
                >
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                       style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-24 truncate">{user.name}</span>
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl overflow-hidden z-50"
                      style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}
                    >
                      <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm hover:opacity-80 transition-opacity"
                            style={{ color: 'var(--text)' }}
                            onClick={() => setDropdownOpen(false)}>
                        <LayoutDashboard size={16} className="opacity-60" />
                        Dashboard
                      </Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm transition-opacity"
                              style={{ color: 'var(--error)', borderTop: '1px solid var(--card-border)' }}>
                        <LogOut size={16} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: 'var(--text)' }}
          onClick={() => setMobileOpen(v => !v)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t"
            style={{ borderColor: 'var(--card-border)', background: 'var(--bg)' }}
          >
            <div className="p-4 flex flex-col gap-2">
              {navLinks.map(({ to, label }) => (
                <Link key={to} to={to} className="px-3 py-2 rounded-lg text-sm font-medium"
                      style={{ color: 'var(--text)' }}>
                  {label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link to="/create" className="px-3 py-2 rounded-lg text-sm font-medium"
                        style={{ color: 'var(--text)' }}>Write</Link>
                  <Link to="/dashboard" className="px-3 py-2 rounded-lg text-sm font-medium"
                        style={{ color: 'var(--text)' }}>Dashboard</Link>
                  <button onClick={handleLogout} className="px-3 py-2 text-left rounded-lg text-sm font-medium"
                          style={{ color: 'var(--error)' }}>Logout</button>
                </>
              ) : (
                <Link to="/login" className="px-3 py-2 rounded-lg text-sm font-medium text-center"
                      style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}>
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const NavLink = ({ to, label, active }) => (
  <Link
    to={to}
    className="relative text-sm font-medium transition-all duration-200 group"
    style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
  >
    {label}
    <span
      className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-200"
      style={{
        background: 'var(--accent)',
        width: active ? '100%' : '0%',
      }}
    />
  </Link>
);

export default Navbar;
