import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BlogDetailPage from './pages/BlogDetailPage';
import AuthPage from './pages/AuthPage';
import CreateBlogPage from './pages/CreateBlogPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/blogs" element={<HomePage />} />
              <Route path="/blogs/:id" element={<BlogDetailPage />} />
              <Route path="/login" element={<AuthPage />} />

              {/* Protected Routes */}
              <Route path="/create" element={
                <ProtectedRoute><CreateBlogPage /></ProtectedRoute>
              } />
              <Route path="/edit/:id" element={
                <ProtectedRoute><CreateBlogPage /></ProtectedRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute><DashboardPage /></ProtectedRoute>
              } />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#1a1a24',
                color: '#e2e8f0',
                border: '1px solid #2a2a3a',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: '#1a1a24' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#1a1a24' },
              },
            }}
          />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
