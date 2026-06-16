import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/auth';

/**
 * Route guard wrapper that redirects unauthenticated users to /login
 * and unauthorised non-admin users to /blogs when an admin role is required.
 *
 * @param {{ children: React.ReactNode, role?: string }} props
 * @returns {React.ReactNode}
 */
export default function ProtectedRoute({ children, role }) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin' && session.role !== 'admin') {
    return <Navigate to="/blogs" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.string,
};

ProtectedRoute.defaultProps = {
  role: undefined,
};
