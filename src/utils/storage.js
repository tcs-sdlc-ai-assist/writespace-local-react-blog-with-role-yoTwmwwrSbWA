const POSTS_KEY = 'writespace_posts';
const USERS_KEY = 'writespace_users';

/**
 * Reads all posts from localStorage.
 * @returns {Array<Object>} Array of post objects, or [] on failure.
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Saves the posts array to localStorage.
 * @param {Array<Object>} posts - The posts array to persist.
 */
export function savePosts(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

/**
 * Reads all users from localStorage.
 * @returns {Array<Object>} Array of user objects, or [] on failure.
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Saves the users array to localStorage.
 * @param {Array<Object>} users - The users array to persist.
 */
export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
