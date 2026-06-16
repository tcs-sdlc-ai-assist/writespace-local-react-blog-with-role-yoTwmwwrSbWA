import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { getPosts } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * Authenticated blog list page rendered at /blogs.
 * Displays all posts sorted newest-first in a responsive grid,
 * or an empty-state prompt when no posts exist.
 * @returns {JSX.Element}
 */
export default function Home() {
  const session = getSession();
  const posts = getPosts().sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">All Blog Posts</h1>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <BlogCard
              post={post}
              index={index}
              session={session}
              key={post.id}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-gray-500 text-lg mb-4">
            No posts yet. Start writing!
          </p>
          <Link
            to="/write"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium transition-colors"
          >
            Write Your First Post
          </Link>
        </div>
      )}
    </div>
  );
}
