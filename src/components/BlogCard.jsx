import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getAvatar } from './Avatar';

const BORDER_COLORS = [
  'border-blue-500',
  'border-purple-500',
  'border-pink-500',
  'border-orange-500',
  'border-green-500',
];

/**
 * Formats a date string or Date object into a human-readable locale string.
 * @param {string | Date} dateValue - The date to format.
 * @returns {string} Formatted date string.
 */
function formatDate(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Returns the first 120 characters of content, appending '...' when truncated.
 * @param {string} content - The full blog post content.
 * @returns {string} The excerpt string.
 */
function getExcerpt(content) {
  if (!content) return '';
  if (content.length > 120) return `${content.slice(0, 120)}...`;
  return content;
}

/**
 * Reusable blog post card component.
 * @param {object} props
 * @param {object} props.post - Blog post data.
 * @param {number} props.index - Index for border color cycling.
 * @param {object} props.session - Current user session.
 * @returns {JSX.Element}
 */
export default function BlogCard({ post, index, session }) {
  const borderColor = BORDER_COLORS[index % BORDER_COLORS.length];
  const canEdit =
    session &&
    (session.role === 'admin' || post.authorId === session.userId);

  return (
    <div
      className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border-t-4 ${borderColor}`}
    >
      <div className="p-5">
        {/* Title */}
        <Link to={`/blog/${post.id}`} className="block">
          <h2 className="text-lg font-bold text-gray-800 truncate hover:text-indigo-600 transition-colors">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-sm text-gray-600 mt-2">
          {getExcerpt(post.content)}
        </p>

        {/* Bottom row: author info + date + edit link */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            {getAvatar(session && post.authorId === session.userId ? session.role : 'user')}
            <span className="text-sm text-gray-700 font-medium">
              {post.authorName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">
              {formatDate(post.createdAt)}
            </span>

            {canEdit && (
              <Link
                to={`/edit/${post.id}`}
                className="text-indigo-500 hover:text-indigo-700 transition-colors"
                aria-label={`Edit ${post.title}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date),
    ]),
    authorId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    authorName: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  session: PropTypes.shape({
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    username: PropTypes.string,
    displayName: PropTypes.string,
    role: PropTypes.string,
  }),
};
