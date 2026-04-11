import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, FileText, Eye, EyeOff, Loader, BookOpen } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', about: '' });
  const [errors, setErrors] = useState({});

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 4) errs.password = 'Minimum 4 characters';
    if (mode === 'register') {
      if (!form.name || form.name.length < 4) errs.name = 'Name must be at least 4 characters';
      if (!form.about) errs.about = 'About is required';
    }
    return errs;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(e2 => ({ ...e2, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        toast.success('Welcome back! 👋');
        navigate(from, { replace: true });
      } else {
        await register({ name: form.name, email: form.email, password: form.password, about: form.about });
        toast.success('Account created! 🎉');
        navigate(from, { replace: true });
      }
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) toast.error('Invalid email or password');
      else if (status === 409) toast.error('Email already exists');
      else toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
         style={{ background: 'var(--bg)' }}>
      {/* Background orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
           style={{ background: 'var(--accent)' }} />
      <div className="fixed bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
           style={{ background: 'var(--accent2)' }} />

      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -24, scale: 0.97 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative w-full max-w-md rounded-3xl overflow-hidden"
        style={{ background: 'var(--card)', border: '1px solid var(--card-border)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
      >
        {/* Gradient top bar */}
        <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))' }} />

        <div className="p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                   style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
                <BookOpen size={20} className="text-white" />
              </div>
              <span className="font-bold text-2xl"
                    style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                BlogSpace
              </span>
            </Link>
          </div>

          {/* Mode Toggle */}
          <div className="flex rounded-xl p-1 mb-8"
               style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--card-border)' }}>
            {['login', 'register'].map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); }}
                className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
                style={{
                  background: mode === m ? 'linear-gradient(135deg, var(--accent), var(--accent2))' : 'transparent',
                  color: mode === m ? 'white' : 'var(--text-muted)',
                }}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence>
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <FormField
                    name="name" type="text" placeholder="Your full name"
                    icon={<User size={16} />} value={form.name}
                    onChange={handleChange} error={errors.name}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <FormField
              name="email" type="email" placeholder="your@email.com"
              icon={<Mail size={16} />} value={form.email}
              onChange={handleChange} error={errors.email}
            />

            <div className="relative">
              <FormField
                name="password" type={showPassword ? 'text' : 'password'}
                placeholder="Password (min 4 chars)"
                icon={<Lock size={16} />} value={form.password}
                onChange={handleChange} error={errors.password}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                className="absolute right-3 top-3.5 transition-opacity hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <AnimatePresence>
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <FormField
                    name="about" type="text" placeholder="Tell us about yourself"
                    icon={<FileText size={16} />} value={form.about}
                    onChange={handleChange} error={errors.about}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all mt-6 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
            >
              {loading ? <Loader size={18} className="animate-spin" /> : null}
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </motion.button>
          </form>

          <p className="text-center text-xs mt-6" style={{ color: 'var(--text-muted)' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErrors({}); }}
              className="font-semibold hover:opacity-80"
              style={{ color: 'var(--accent)' }}
            >
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const FormField = ({ name, type, placeholder, icon, value, onChange, error }) => (
  <div>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
        {icon}
      </span>
      <input
        name={name} type={type} placeholder={placeholder} value={value}
        onChange={onChange} autoComplete={name}
        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${error ? 'var(--error)' : 'var(--card-border)'}`,
          color: 'var(--text)',
        }}
        onFocus={e => e.target.style.border = `1px solid ${error ? 'var(--error)' : 'var(--accent)'}`}
        onBlur={e => e.target.style.border = `1px solid ${error ? 'var(--error)' : 'var(--card-border)'}`}
      />
    </div>
    {error && <p className="text-xs mt-1 ml-1" style={{ color: 'var(--error)' }}>{error}</p>}
  </div>
);

export default AuthPage;
