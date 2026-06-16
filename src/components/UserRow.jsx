import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * Formats a date string or Date object into a human-readable locale string.
 * @param {string|Date} dateValue - The date to format.
 * @returns {string} A formatted date string (e.g. "Jun 16, 2026").
 */
function formatDate(dateValue) {
  if (!dateValue) return '—';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Returns Tailwind classes for the role badge pill.
 * @param {string} role - 'admin' or 'user'.
 * @returns {string} Tailwind class string.
 */
function roleBadgeClasses(role) {
  if (role === 'admin') {
    return 'bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full text-xs font-medium';
  }
  return 'bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs font-medium';
}

/**
 * Renders a single user as both a desktop table row and a mobile card.
 *
 * @param {object} props
 * @param {object} props.user - User object with id, displayName, username, password, role, createdAt.
 * @param {function} props.onDelete - Callback invoked with the user id when the delete button is clicked.
 * @param {object} props.currentSession - Current session with userId, username, displayName, role.
 * @returns {JSX.Element}
 */
export default function UserRow({ user, onDelete, currentSession }) {
  const isDefaultAdmin = user.username === 'admin';
  const isSelf = user.id === currentSession.userId;
  const deleteDisabled = isDefaultAdmin || isSelf;

  const deleteButtonClasses = deleteDisabled
    ? 'px-3 py-1 rounded-lg text-sm text-gray-400 cursor-not-allowed'
    : 'bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1 rounded-lg text-sm transition-colors';

  const handleDelete = () => {
    if (!deleteDisabled) {
      onDelete(user.id);
    }
  };

  return (
    <>
      {/* Desktop layout — visible from md breakpoint */}
      <tr className="hidden md:table-row border-b border-gray-100 hover:bg-gray-50 transition-colors">
        <td className="px-4 py-3">
          {getAvatar(user.role)}
        </td>
        <td className="px-4 py-3 text-sm text-gray-900 font-medium">
          {user.displayName}
        </td>
        <td className="px-4 py-3 text-sm text-gray-600">
          {user.username}
        </td>
        <td className="px-4 py-3">
          <span className={roleBadgeClasses(user.role)}>
            {user.role}
          </span>
        </td>
        <td className="px-4 py-3 text-sm text-gray-500">
          {formatDate(user.createdAt)}
        </td>
        <td className="px-4 py-3 text-right">
          <button
            type="button"
            disabled={deleteDisabled}
            onClick={handleDelete}
            className={deleteButtonClasses}
          >
            Delete
          </button>
        </td>
      </tr>

      {/* Mobile layout — visible below md breakpoint */}
      <tr className="md:hidden">
        <td colSpan="6" className="p-0">
          <div className="flex items-start gap-3 p-4 border-b border-gray-100">
            <div className="flex-shrink-0 mt-0.5">
              {getAvatar(user.role)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-gray-900 truncate">
                  {user.displayName}
                </span>
                <span className={roleBadgeClasses(user.role)}>
                  {user.role}
                </span>
              </div>

              <p className="text-sm text-gray-600 truncate">
                {user.username}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {formatDate(user.createdAt)}
              </p>

              <div className="mt-2">
                <button
                  type="button"
                  disabled={deleteDisabled}
                  onClick={handleDelete}
                  className={deleteButtonClasses}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </td>
      </tr>
    </>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    password: PropTypes.string,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  currentSession: PropTypes.shape({
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    username: PropTypes.string.isRequired,
    displayName: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }).isRequired,
};
