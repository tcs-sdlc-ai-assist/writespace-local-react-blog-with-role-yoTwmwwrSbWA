import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getSession } from '../utils/auth';
import { getAvatar } from '../components/Avatar';

/**
 * ReadBlog — single post view page rendered at /blog/:id.
 * Displays the full post content, author info, and edit/delete controls
 * when the current user has permission.
 */
export default function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = getSession();
  const posts = getPosts();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-8 text-center">
        <p className="text-gray-600 text-lg mb-4">Post not found</p>
        <Link
          to="/blogs"
          className="text-indigo-600 hover:underline font-medium"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  const canEdit =
    session &&
    (session.role === 'admin' || post.authorId === session.userId);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      savePosts(posts.filter((p) => p.id !== id));
      navigate('/blogs');
    }
  };

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const avatarRole = post.authorId === 'admin' ? 'admin' : 'user';

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <Link
        to="/blogs"
        className="text-indigo-600 hover:underline mb-6 inline-block"
      >
        ← Back to Blogs
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>

      <div className="flex items-center gap-3 mb-6">
        {getAvatar(avatarRole)}
        <span className="text-gray-700 font-medium">{post.authorName}</span>
        {formattedDate && (
          <span className="text-gray-400 text-sm">{formattedDate}</span>
        )}
      </div>

      <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
        {post.content}
      </div>

      {canEdit && (
        <div className="flex gap-3 mt-8">
          <Link
            to={`/edit/${post.id}`}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
