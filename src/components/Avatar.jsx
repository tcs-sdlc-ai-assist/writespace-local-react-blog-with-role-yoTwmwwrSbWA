/**
 * Returns a styled avatar <span> element based on the user role.
 * @param {string} role - The role of the user ('admin' | 'user').
 * @returns {JSX.Element} A styled <span> with an emoji representing the role.
 */
export function getAvatar(role) {
  if (role === 'admin') {
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold">
        👑
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
      📖
    </span>
  );
}
