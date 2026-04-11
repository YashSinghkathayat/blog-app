import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PenLine, AlignLeft, Tag, Loader, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import postService from '../services/postService';
import categoryService from '../services/categoryService';
import { useAuth } from '../context/AuthContext';

const CreateBlogPage = () => {
  const { id } = useParams(); // present for edit mode
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [form, setForm] = useState({
    title: '',
    content: '',
    categoryId: '',
    imageName: 'default.png',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    categoryService.getAllCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    if (isEdit) {
      postService.getPostById(parseInt(id))
        .then(post => {
          setForm({
            title: post.title || '',
            content: post.content || '',
            categoryId: post.category?.categoryId || '',
            imageName: post.imageName || 'default.png',
          });
        })
        .catch(() => {
          toast.error('Failed to load post');
          navigate('/dashboard');
        })
        .finally(() => setFetching(false));
    }
  }, [id]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.content.trim()) errs.content = 'Content is required';
    if (!form.categoryId) errs.categoryId = 'Category is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      const dto = {
        title: form.title,
        content: form.content,
        imageName: form.imageName,
      };
      if (isEdit) {
        await postService.updatePost(dto, parseInt(id));
        toast.success('Post updated! ✅');
        navigate(`/blogs/${id}`);
      } else {
        const userId = user?.id;
        if (!userId) {
          throw new Error('Missing authenticated user id');
        }

        const created = await postService.createPost(dto, userId, parseInt(form.categoryId));
        const createdPostId = created?.postid ?? created?.postId;

        if (!createdPostId) {
          throw new Error('Post created but id was missing in response');
        }

        toast.success('Post published! 🚀');
        navigate(`/blogs/${createdPostId}`);
      }
    } catch (err) {
      const status = err.response?.status;
      if (!isEdit && err.message === 'Missing authenticated user id') {
        toast.error('Session expired. Please log in again.');
      } else if (status === 401 || status === 403) {
        toast.error('You are not authorized. Please log in again.');
      } else if (status === 404) {
        toast.error('User or category not found.');
      } else {
        toast.error(isEdit ? 'Failed to update post.' : 'Failed to create post.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(e2 => ({ ...e2, [e.target.name]: undefined }));
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="w-10 h-10 border-4 rounded-full animate-spin"
             style={{ borderColor: 'var(--card-border)', borderTopColor: 'var(--accent)' }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: 'var(--bg)' }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 text-sm mb-6 hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft size={16} /> Go Back
          </button>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
              <PenLine size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
                {isEdit ? 'Edit Blog Post' : 'Write New Post'}
              </h1>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {isEdit ? 'Update your story' : 'Share your ideas with the world'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl p-8"
               style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                       style={{ color: 'var(--text)' }}>
                  <Tag size={15} style={{ color: 'var(--accent)' }} /> Category
                </label>
                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all appearance-none cursor-pointer"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${errors.categoryId ? 'var(--error)' : 'var(--card-border)'}`,
                    color: form.categoryId ? 'var(--text)' : 'var(--text-muted)',
                  }}
                >
                  <option value="" style={{ background: '#1a1a24' }}>Select a category</option>
                  {categories.map(cat => (
                    <option key={cat.categoryId} value={cat.categoryId} style={{ background: '#1a1a24' }}>
                      {cat.categoryTitle}
                    </option>
                  ))}
                </select>
                {errors.categoryId && <p className="text-xs mt-1 ml-1" style={{ color: 'var(--error)' }}>{errors.categoryId}</p>}
              </div>

              {/* Title */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                       style={{ color: 'var(--text)' }}>
                  <PenLine size={15} style={{ color: 'var(--accent)' }} /> Title
                </label>
                <input
                  name="title" type="text"
                  placeholder="An interesting title..."
                  value={form.title} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${errors.title ? 'var(--error)' : 'var(--card-border)'}`,
                    color: 'var(--text)',
                  }}
                  onFocus={e => e.target.style.border = `1px solid ${errors.title ? 'var(--error)' : 'var(--accent)'}`}
                  onBlur={e => e.target.style.border = `1px solid ${errors.title ? 'var(--error)' : 'var(--card-border)'}`}
                />
                {errors.title && <p className="text-xs mt-1 ml-1" style={{ color: 'var(--error)' }}>{errors.title}</p>}
              </div>

              {/* Content */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                       style={{ color: 'var(--text)' }}>
                  <AlignLeft size={15} style={{ color: 'var(--accent)' }} /> Content
                </label>
                <textarea
                  name="content"
                  placeholder="Write your story here..."
                  value={form.content} onChange={handleChange}
                  rows={12}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none font-mono leading-7"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${errors.content ? 'var(--error)' : 'var(--card-border)'}`,
                    color: 'var(--text)',
                  }}
                  onFocus={e => e.target.style.border = `1px solid ${errors.content ? 'var(--error)' : 'var(--accent)'}`}
                  onBlur={e => e.target.style.border = `1px solid ${errors.content ? 'var(--error)' : 'var(--card-border)'}`}
                />
                {errors.content && <p className="text-xs mt-1 ml-1" style={{ color: 'var(--error)' }}>{errors.content}</p>}
                <p className="text-xs mt-1 text-right" style={{ color: 'var(--text-muted)' }}>
                  {form.content.length} chars
                </p>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
              >
                {loading ? <Loader size={18} className="animate-spin" /> : <PenLine size={18} />}
                {loading ? 'Publishing...' : isEdit ? 'Update Post' : 'Publish Post'}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateBlogPage;
