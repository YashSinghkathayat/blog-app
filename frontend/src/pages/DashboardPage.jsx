import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PenLine, Trash2, Edit3, LayoutDashboard, User, FileText, Plus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import postService from '../services/postService';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    postService.getPostsByUser(user.id)
      .then(setPosts)
      .catch(() => toast.error('Failed to load your posts.'))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (postId) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await postService.deletePost(postId);
      setPosts(p => p.filter(post => post.postid !== postId));
      toast.success('Post deleted!');
    } catch {
      toast.error('Failed to delete.');
    }
  };

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: 'var(--bg)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
              <LayoutDashboard size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>My Dashboard</h1>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Welcome back, <span style={{ color: 'var(--accent)' }}>{user?.name}</span>
              </p>
            </div>
          </div>
          <Link
            to="/create"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
          >
            <Plus size={16} /> New Post
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10"
        >
          {[
            { icon: <FileText size={20} />, label: 'Total Posts', value: posts.length },
            { icon: <User size={20} />, label: 'Account', value: user?.name?.split(' ')[0] || 'Writer' },
            { icon: <PenLine size={20} />, label: 'Email', value: user?.email?.split('@')[0] || '' },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl p-5"
                 style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}>
              <div className="flex items-center gap-2 mb-2" style={{ color: 'var(--accent)' }}>
                {stat.icon}
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </span>
              </div>
              <p className="text-xl font-bold truncate" style={{ color: 'var(--text)' }}>{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Posts List */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--text)' }}>
            Your Posts ({posts.length})
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 rounded-full animate-spin"
                   style={{ borderColor: 'var(--card-border)', borderTopColor: 'var(--accent)' }} />
            </div>
          ) : posts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 rounded-2xl"
              style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}
            >
              <div className="text-5xl mb-4">✍️</div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text)' }}>No posts yet</h3>
              <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                Start writing your first blog post!
              </p>
              <Link to="/create"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
                    style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}>
                <PenLine size={16} /> Write First Post
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {posts.map((post, i) => (
                  <motion.div
                    key={post.postid}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start sm:items-center justify-between gap-4 p-5 rounded-xl group"
                    style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {post.category && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--accent)' }}>
                            {post.category.categoryTitle}
                          </span>
                        )}
                      </div>
                      <Link to={`/blogs/${post.postid}`}
                            className="font-semibold text-sm line-clamp-1 hover:opacity-80 transition-opacity"
                            style={{ color: 'var(--text)' }}>
                        {post.title}
                      </Link>
                      <p className="text-xs mt-1 line-clamp-1" style={{ color: 'var(--text-muted)' }}>
                        {post.content?.substring(0, 80)}...
                      </p>
                      {post.addeddate && (
                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>
                          {new Date(post.addeddate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link to={`/edit/${post.postid}`}
                            className="p-2 rounded-lg transition-all hover:opacity-80"
                            style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--accent)' }}>
                        <Edit3 size={15} />
                      </Link>
                      <button onClick={() => handleDelete(post.postid)}
                              className="p-2 rounded-lg transition-all hover:opacity-80"
                              style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)' }}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
