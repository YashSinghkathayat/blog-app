import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, User, Tag, ArrowLeft, Edit3, Trash2,
  MessageCircle, Send, Loader
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import postService from '../services/postService';
import commentService from '../services/commentService';
import { useAuth } from '../context/AuthContext';

const BlogDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postData, commentsData] = await Promise.all([
          postService.getPostById(parseInt(id)),
          commentService.getCommentsByPost(parseInt(id)),
        ]);
        setPost(postData);
        setComments(commentsData);
      } catch {
        toast.error('Failed to load post.');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await postService.deletePost(parseInt(id));
      toast.success('Post deleted!');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to delete post.');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    if (!user) { toast.error('Login to comment'); return; }
    setSubmittingComment(true);
    try {
      const newComment = await commentService.createComment(parseInt(id), user.id, commentText);
      setComments(prev => [newComment, ...prev]);
      setCommentText('');
      toast.success('Comment posted!');
    } catch {
      toast.error('Failed to post comment.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      setComments(prev => prev.filter(c => c.id !== commentId));
      toast.success('Comment deleted');
    } catch {
      toast.error('Failed to delete comment');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="w-10 h-10 border-4 rounded-full animate-spin"
             style={{ borderColor: 'var(--card-border)', borderTopColor: 'var(--accent)' }} />
      </div>
    );
  }

  if (!post) return null;

  const date = post.addeddate
    ? new Date(post.addeddate).toLocaleDateString('en-US', { dateStyle: 'long' })
    : '';
  const isAuthor = user && post.user && user.id === post.user.id;

  return (
    <div className="min-h-screen pb-16" style={{ background: 'var(--bg)' }}>
      {/* Hero */}
      <div className="relative overflow-hidden py-16"
           style={{ background: 'linear-gradient(180deg, rgba(108,99,255,0.08) 0%, transparent 100%)' }}>
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link to="/"
                  className="inline-flex items-center gap-2 text-sm mb-6 hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--text-muted)' }}>
              <ArrowLeft size={16} /> Back to Home
            </Link>

            {post.category && (
              <div className="flex items-center gap-1.5 mb-3">
                <Tag size={12} style={{ color: 'var(--accent)' }} />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                  {post.category.categoryTitle}
                </span>
              </div>
            )}

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-6"
                style={{ color: 'var(--text)' }}>
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                     style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
                  {post.user?.name?.charAt(0).toUpperCase() || 'A'}
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                  {post.user?.name || 'Anonymous'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                <Calendar size={14} />
                {date}
              </div>
            </div>

            {isAuthor && (
              <div className="flex items-center gap-3">
                <Link to={`/edit/${post.postid}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
                      style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--text)' }}>
                  <Edit3 size={15} /> Edit
                </Link>
                <button onClick={handleDelete}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: 'var(--error)' }}>
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl p-8 mb-10"
          style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}
        >
          <div className="prose-content text-base leading-8 whitespace-pre-wrap"
               style={{ color: 'var(--text-muted)' }}>
            {post.content}
          </div>
        </motion.div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle size={20} style={{ color: 'var(--accent)' }} />
            <h2 className="text-xl font-bold" style={{ color: 'var(--text)' }}>
              {comments.length} Comment{comments.length !== 1 ? 's' : ''}
            </h2>
          </div>

          {/* Comment Form */}
          {user ? (
            <form onSubmit={handleComment} className="mb-8">
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 mt-1"
                     style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    placeholder="Share your thoughts..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-sm resize-none outline-none transition-all"
                    style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--text)' }}
                    onFocus={e => e.target.style.border = '1px solid var(--accent)'}
                    onBlur={e => e.target.style.border = '1px solid var(--card-border)'}
                  />
                  <div className="flex justify-end mt-2">
                    <button
                      type="submit"
                      disabled={submittingComment || !commentText.trim()}
                      className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-50"
                      style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
                    >
                      {submittingComment ? <Loader size={15} className="animate-spin" /> : <Send size={15} />}
                      {submittingComment ? 'Posting...' : 'Post'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="mb-8 p-4 rounded-xl text-sm text-center"
                 style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--text-muted)' }}>
              <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign in</Link> to leave a comment
            </div>
          )}

          {/* Comments List */}
          <AnimatePresence>
            {comments.map((comment, i) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-3 mb-6"
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                     style={{ background: `hsl(${comment.id * 47 % 360}, 65%, 55%)` }}>
                  {comment.user?.name?.charAt(0).toUpperCase() || '?'}
                </div>
                <div className="flex-1">
                  <div className="rounded-xl px-4 py-3"
                       style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
                        {comment.user?.name || 'Anonymous'}
                      </span>
                      {user && comment.user && user.id === comment.user.id && (
                        <button onClick={() => handleDeleteComment(comment.id)} className="text-xs hover:opacity-80"
                                style={{ color: 'var(--error)' }}>
                          Delete
                        </button>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {comment.content}
                    </p>
                    {comment.createdAt && (
                      <p className="text-xs mt-2" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>
                        {new Date(comment.createdAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {comments.length === 0 && (
            <div className="text-center py-10" style={{ color: 'var(--text-muted)' }}>
              <MessageCircle size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No comments yet. Be the first!</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
