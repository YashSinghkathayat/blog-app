import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, Sparkles, TrendingUp } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import SkeletonCard from '../components/SkeletonCard';
import postService from '../services/postService';

const POSTS_PER_PAGE = 9;

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await postService.getAllPosts();
        setPosts(data);
      } catch (err) {
        setError('Failed to load posts. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const filtered = useMemo(() =>
    posts.filter(p =>
      p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.content?.toLowerCase().includes(search.toLowerCase()) ||
      p.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.categoryTitle?.toLowerCase().includes(search.toLowerCase())
    ),
    [posts, search]
  );

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Background orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
             style={{ background: 'var(--accent)' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
             style={{ background: 'var(--accent2)' }} />

        <div className="relative max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 justify-center mb-4"
          >
            <Sparkles size={16} style={{ color: 'var(--accent)' }} />
            <span className="text-sm font-semibold tracking-widest uppercase"
                  style={{ color: 'var(--accent)' }}>
              Discover Stories
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold mb-4 leading-tight"
            style={{ color: 'var(--text)' }}
          >
            Ideas & Stories{' '}
            <span style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Worth Reading
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg mb-10"
            style={{ color: 'var(--text-muted)' }}
          >
            Explore {posts.length} articles from passionate writers. Find your next great read.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative max-w-xl mx-auto"
          >
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search blogs, authors, categories..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-sm outline-none transition-all duration-200"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--card-border)',
                color: 'var(--text)',
                boxShadow: '0 0 0 0 transparent',
              }}
              onFocus={e => e.target.style.boxShadow = '0 0 0 2px var(--accent)'}
              onBlur={e => e.target.style.boxShadow = '0 0 0 0 transparent'}
            />
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {/* Stats row */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 mb-8"
          >
            <TrendingUp size={16} style={{ color: 'var(--accent)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              {filtered.length} {search ? 'results found' : 'articles'} {search && `for "${search}"`}
            </span>
          </motion.div>
        )}

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="rounded-2xl p-8 text-center mb-8"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}
          >
            <p style={{ color: 'var(--error)' }}>{error}</p>
          </motion.div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
            : paginated.map((post, i) => <BlogCard key={post.postid} post={post} index={i} />)
          }
        </div>

        {/* Empty state */}
        {!loading && !error && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text)' }}>
              {search ? 'No results found' : 'No posts yet'}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {search ? 'Try a different search term' : 'Be the first to publish!'}
            </p>
          </motion.div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-3 mt-12"
          >
            <PageBtn
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              icon={<ChevronLeft size={18} />}
            />
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-9 h-9 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{
                  background: page === p ? 'linear-gradient(135deg, var(--accent), var(--accent2))' : 'var(--card)',
                  border: '1px solid var(--card-border)',
                  color: page === p ? 'white' : 'var(--text-muted)',
                }}
              >
                {p}
              </button>
            ))}
            <PageBtn
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              icon={<ChevronRight size={18} />}
            />
          </motion.div>
        )}
      </section>
    </div>
  );
};

const PageBtn = ({ onClick, disabled, icon }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 disabled:opacity-30"
    style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--text)' }}
  >
    {icon}
  </button>
);

export default HomePage;
