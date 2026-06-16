import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * Create / Edit blog post page.
 * Serves both /write (create mode) and /edit/:id (edit mode).
 * @returns {JSX.Element}
 */
export default function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = getSession();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;

    const post = getPosts().find((p) => p.id === id);

    if (!post) {
      setError('Post not found');
      return;
    }

    if (session?.role !== 'admin' && post.authorId !== session?.userId) {
      navigate('/blogs');
      return;
    }

    setTitle(post.title);
    setContent(post.content);
  }, [id, isEdit, navigate, session?.role, session?.userId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    if (isEdit) {
      const updated = getPosts().map((p) =>
        p.id === id ? { ...p, title, content } : p,
      );
      savePosts(updated);
      navigate('/blog/' + id);
    } else {
      const newId = crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).substr(2);

      const newPost = {
        id: newId,
        title,
        content,
        createdAt: new Date().toISOString(),
        authorId: session.userId,
        authorName: session.displayName,
      };

      savePosts([...getPosts(), newPost]);
      navigate('/blog/' + newId);
    }
  };

  if (error === 'Post not found') {
    return (
      <div className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {isEdit ? 'Edit Post' : 'Write New Post'}
        </h1>
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-red-500 text-lg font-medium mb-4">
            Post not found
          </p>
          <button
            type="button"
            onClick={() => navigate('/blogs')}
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ← Back to Blogs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        {isEdit ? 'Edit Post' : 'Write New Post'}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-lg"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your content here..."
          rows={12}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none mt-4"
        />

        <p className="text-sm text-gray-400 mt-1 text-right">
          {content.length} characters
        </p>

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 font-medium"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-200 font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
