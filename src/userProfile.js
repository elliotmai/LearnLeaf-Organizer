/**
 * The signed-in person's profile as the app keeps it, built from their
 * Firebase user and their users/{uid} document.
 *
 * `data` is the document's fields, or null when it couldn't be read (offline,
 * or Firestore still waking up when the app opens cold inside Hive on a phone).
 * Then the copy saved last time (`cached`, localStorage "user") stands in, if
 * it's the same person, and failing that the bare Firebase user does. Either
 * way the person stays signed in: a profile read that fails must never look
 * like a sign-out, or the login page flashes up and Hive signs them in again.
 */
export function profileFrom(firebaseUser, data, cached = null) {
  const same = cached && cached.id === firebaseUser.uid ? cached : null;
  const d = data || same || {};
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email,
    name: d.name || '',
    timeFormat: d.timeFormat || '12h',
    dateFormat: d.dateFormat || 'MM/DD/YYYY',
    notifications: d.notifications || false,
    notificationsFrequency: d.notificationsFrequency || [true, false, false, false],
    icsURLs: d.icsURLs || {},
  };
}

/** localStorage "user", or null. */
export function savedProfile() {
  try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
}
