import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Authenticated navigation bar.
 * Displays brand, nav links, avatar chip, and logout button.
 * Includes a responsive mobile hamburger menu.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const session = getSession();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Left – brand */}
        <Link to="/blogs" className="text-xl font-bold text-indigo-600">
          WriteSpace
        </Link>

        {/* Center – desktop nav links */}
        <div className="hidden md:flex gap-6">
          <Link
            to="/blogs"
            className="text-gray-600 hover:text-indigo-600 font-medium"
          >
            All Blogs
          </Link>
          <Link
            to="/write"
            className="text-gray-600 hover:text-indigo-600 font-medium"
          >
            Write
          </Link>
          {session && session.role === 'admin' && (
            <Link
              to="/users"
              className="text-gray-600 hover:text-indigo-600 font-medium"
            >
              Users
            </Link>
          )}
        </div>

        {/* Right – desktop avatar + logout */}
        <div className="hidden md:flex items-center gap-3">
          {session && (
            <>
              <span className="flex items-center gap-2">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-700">
                  {session.displayName}
                </span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded-lg text-sm font-medium"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          className="md:hidden text-2xl text-gray-700 focus:outline-none"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          <Link
            to="/blogs"
            className="text-gray-600 hover:text-indigo-600 font-medium"
            onClick={() => setIsOpen(false)}
          >
            All Blogs
          </Link>
          <Link
            to="/write"
            className="text-gray-600 hover:text-indigo-600 font-medium"
            onClick={() => setIsOpen(false)}
          >
            Write
          </Link>
          {session && session.role === 'admin' && (
            <Link
              to="/users"
              className="text-gray-600 hover:text-indigo-600 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Users
            </Link>
          )}

          {session && (
            <>
              <span className="flex items-center gap-2">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-700">
                  {session.displayName}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded-lg text-sm font-medium w-fit"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
