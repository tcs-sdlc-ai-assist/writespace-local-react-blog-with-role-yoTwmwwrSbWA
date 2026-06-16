import { useState } from 'react';
import UserRow from '../components/UserRow';
import { getUsers, saveUsers } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * Admin user-management page rendered at /users.
 * Allows creating new users and deleting existing ones.
 * @returns {JSX.Element}
 */
export default function UserManagement() {
  const session = getSession();
  const [userList, setUserList] = useState(getUsers());

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  /**
   * Creates a new user after validating the form fields.
   * @param {Event} e - The form submit event.
   */
  function handleCreateUser(e) {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!displayName.trim() || !username.trim() || !password.trim() || !role) {
      setFormError('All fields are required');
      return;
    }

    if (userList.some((u) => u.username === username) || username === 'admin') {
      setFormError('Username already exists');
      return;
    }

    const id = crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).substr(2);

    const newUser = {
      id,
      displayName,
      username,
      password,
      role,
      createdAt: new Date().toISOString(),
    };

    const updated = [...userList, newUser];
    saveUsers(updated);
    setUserList(updated);

    setDisplayName('');
    setUsername('');
    setPassword('');
    setRole('user');
    setFormSuccess('User created successfully!');
  }

  /**
   * Deletes a user after confirmation, with safety guards for the default
   * admin account and the currently logged-in user.
   * @param {string} userId - The id of the user to delete.
   */
  function handleDeleteUser(userId) {
    const user = userList.find((u) => u.id === userId);
    if (!user) return;
    if (user.username === 'admin') return;
    if (userId === session.userId) return;
    if (!window.confirm(`Delete user ${user.displayName}?`)) return;

    const updated = userList.filter((u) => u.id !== userId);
    saveUsers(updated);
    setUserList(updated);
  }

  const inputClasses =
    'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors';

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">User Management</h1>

      {/* ── Create User Form ── */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Create New User</h2>

        <form onSubmit={handleCreateUser}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 mb-1">
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                placeholder="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </div>
          </div>

          {formError && (
            <p className="text-red-500 text-sm mt-3">{formError}</p>
          )}
          {formSuccess && (
            <p className="text-green-500 text-sm mt-3">{formSuccess}</p>
          )}

          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 font-medium mt-4 transition-colors"
          >
            Create User
          </button>
        </form>
      </div>

      {/* ── User List ── */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {userList.length === 0 ? (
          <p className="text-gray-500 p-6 text-center">No users registered yet.</p>
        ) : (
          <>
            {/* Desktop table */}
            <table className="hidden md:table w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Avatar
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Username
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {userList.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onDelete={handleDeleteUser}
                    currentSession={session}
                  />
                ))}
              </tbody>
            </table>

            {/* Mobile stacked cards */}
            <table className="md:hidden w-full">
              <tbody>
                {userList.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onDelete={handleDeleteUser}
                    currentSession={session}
                  />
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
