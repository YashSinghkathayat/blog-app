import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, Tag, ArrowRight } from 'lucide-react';

const BlogCard = ({ post, index = 0 }) => {
  const date = post.addeddate
    ? new Date(post.addeddate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Unknown date';

  const excerpt = post.content?.length > 120
    ? post.content.substring(0, 120) + '...'
    : post.content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--card-border)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
        transition: 'box-shadow 0.3s, transform 0.3s',
      }}
    >
      {/* Gradient Banner */}
      <div
        className="h-2 w-full"
        style={{ background: `linear-gradient(90deg, hsl(${(post.postid || 0) * 47 % 360}, 70%, 55%), hsl(${(post.postid || 0) * 47 % 360 + 60}, 70%, 60%))` }}
      />

      <Link to={`/blogs/${post.postid}`} className="block p-6">
        {/* Category Badge */}
        {post.category && (
          <div className="flex items-center gap-1.5 mb-3">
            <Tag size={12} style={{ color: 'var(--accent)' }} />
            <span className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}>
              {post.category.categoryTitle}
            </span>
          </div>
        )}

        {/* Title */}
        <h2 className="text-lg font-bold mb-3 leading-snug group-hover:opacity-80 transition-opacity line-clamp-2"
            style={{ color: 'var(--text)' }}>
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-sm leading-relaxed mb-4 line-clamp-3"
           style={{ color: 'var(--text-muted)' }}>
          {excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <User size={13} style={{ color: 'var(--text-muted)' }} />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {post.user?.name || 'Anonymous'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={13} style={{ color: 'var(--text-muted)' }} />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{date}</span>
            </div>
          </div>
          <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center gap-1 text-xs font-medium"
            style={{ color: 'var(--accent)' }}
          >
            Read <ArrowRight size={13} />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogCard;
