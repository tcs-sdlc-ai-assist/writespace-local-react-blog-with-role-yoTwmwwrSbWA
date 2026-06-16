import { Link } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Guest / public navigation bar.
 * Shows login & register links for unauthenticated visitors,
 * and an avatar chip with a dashboard link for authenticated users.
 */
export default function PublicNavbar() {
  const session = getSession();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm px-6 py-3 flex justify-between items-center">
      {/* Left – brand */}
      <Link to="/" className="text-xl font-bold text-indigo-600">
        WriteSpace
      </Link>

      {/* Right – contextual actions */}
      {session ? (
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2">
            {getAvatar(session.role)}
            {session.displayName}
          </span>

          <Link
            to={session.role === 'admin' ? '/admin' : '/blogs'}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 ml-3"
          >
            Go to Dashboard
          </Link>
        </div>
      ) : (
        <div className="flex items-center">
          <Link
            to="/login"
            className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 ml-3"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
