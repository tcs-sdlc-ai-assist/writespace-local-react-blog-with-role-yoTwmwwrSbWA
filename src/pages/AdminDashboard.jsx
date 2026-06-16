import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { getPosts, savePosts } from '../utils/storage';
import { getUsers } from '../utils/storage';
import { getSession } from '../utils/auth';
import { getAvatar } from '../components/Avatar';

/**
 * Admin dashboard overview page rendered at /admin.
 * Displays aggregate stats, quick-action links, and a list of recent posts
 * with edit / delete controls.
 */
export default function AdminDashboard() {
  const session = getSession();
  const navigate = useNavigate();
  const users = getUsers();

  const [postList, setPostList] = useState(() => getPosts());

  /* ---------- derived stats ---------- */
  const totalPosts = postList.length;
  const totalUsers = users.length + 1; // +1 for hard-coded admin
  const admins = users.filter((u) => u.role === 'admin').length + 1;
  const regularUsers = users.filter((u) => u.role === 'user').length;

  const recentPosts = [...postList]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  /* ---------- handlers ---------- */

  /**
   * Deletes a post after user confirmation.
   * @param {string} postId - The id of the post to delete.
   */
  function handleDelete(postId) {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }
    const updated = getPosts().filter((p) => p.id !== postId);
    savePosts(updated);
    setPostList(updated);
  }

  /* ---------- render ---------- */
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Gradient banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8 px-6 rounded-xl mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-indigo-100 mt-2">
          Welcome back, {session?.displayName ?? 'Admin'}!
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon="📝" label="Total Posts" value={totalPosts} color="bg-blue-100" />
        <StatCard icon="👥" label="Total Users" value={totalUsers} color="bg-green-100" />
        <StatCard icon="👑" label="Admins" value={admins} color="bg-violet-100" />
        <StatCard icon="📖" label="Regular Users" value={regularUsers} color="bg-indigo-100" />
      </div>

      {/* Quick actions */}
      <div className="flex gap-4 mb-8">
        <Link
          to="/write"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 font-medium"
        >
          Write New Post
        </Link>
        <Link
          to="/users"
          className="bg-purple-600 text-white px-5 py-2.5 rounded-lg hover:bg-purple-700 font-medium"
        >
          Manage Users
        </Link>
      </div>

      {/* Recent posts */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Posts</h2>

        {recentPosts.length === 0 ? (
          <p className="text-gray-500">No posts yet.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {recentPosts.map((post) => (
              <li
                key={post.id}
                className="flex items-center justify-between py-3 gap-4"
              >
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/blog/${post.id}`}
                    className="font-medium text-gray-800 hover:underline truncate block"
                  >
                    {post.title}
                  </Link>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-gray-500">
                      {post.author ?? 'Unknown'}
                    </span>
                    <span className="text-sm text-gray-400">
                      {post.createdAt
                        ? new Date(post.createdAt).toLocaleDateString()
                        : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    to={`/edit/${post.id}`}
                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
