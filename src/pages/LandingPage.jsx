import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import BlogCard from '../components/BlogCard';
import { getPosts } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * Features data for the "Why WriteSpace?" section.
 */
const FEATURES = [
  {
    emoji: '✍️',
    title: 'Write Freely',
    description:
      'Express your thoughts with a clean, distraction-free writing experience.',
  },
  {
    emoji: '🔒',
    title: 'Private & Local',
    description:
      'Your data stays in your browser. No servers, no tracking.',
  },
  {
    emoji: '⚡',
    title: 'Instant & Fast',
    description:
      'No loading, no waiting. Everything happens instantly.',
  },
];

/**
 * Public landing page for WriteSpace.
 * Displays hero, features, latest posts, and footer sections.
 * @returns {JSX.Element}
 */
export default function LandingPage() {
  const session = getSession();

  const latestPosts = getPosts()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Public Navbar ── */}
      <PublicNavbar />

      {/* ── Hero Section ── */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">WriteSpace</h1>
        <p className="text-xl text-indigo-100 mb-8">
          Your personal space to write, share, and inspire.
        </p>

        {session ? (
          <Link
            to={session.role === 'admin' ? '/admin' : '/blogs'}
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 inline-block"
          >
            Go to Dashboard
          </Link>
        ) : (
          <div>
            <Link
              to="/register"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 mr-4 inline-block"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 inline-block"
            >
              Login
            </Link>
          </div>
        )}
      </section>

      {/* ── Features Section ── */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why WriteSpace?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-xl shadow-md p-6 text-center"
            >
              <div className="text-4xl mb-4">{feature.emoji}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Latest Posts Section ── */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Latest Posts</h2>

        {latestPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {latestPosts.map((post, index) =>
              session ? (
                <BlogCard
                  key={post.id}
                  post={post}
                  index={index}
                  session={session}
                />
              ) : (
                <Link key={post.id} to="/login" className="block">
                  <BlogCard post={post} index={index} session={null} />
                </Link>
              ),
            )}
          </div>
        ) : (
          <p className="text-gray-500 text-center">
            No posts yet. Be the first to write!
          </p>
        )}
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-800 text-white py-8 px-6 text-center mt-auto">
        <nav>
          <Link to="/" className="text-gray-400 hover:text-white mx-3">
            Home
          </Link>
          <Link to="/login" className="text-gray-400 hover:text-white mx-3">
            Login
          </Link>
          <Link to="/register" className="text-gray-400 hover:text-white mx-3">
            Register
          </Link>
        </nav>
        <p className="text-gray-500 mt-4">
          © 2024 WriteSpace. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
