// Placeholder guard. Once Supabase Auth is wired, this will check the
// current session's role and redirect non-admins. For now it just passes
// children through so the /admin route is reachable during development.
//
// Intentionally NOT enforcing anything yet - leaving real access control
// to be implemented alongside the Supabase integration task.

export default function RequireAdmin({ children }) {
  // TODO: read role from useAuthStore and redirect to /auth when not admin.
  return children;
}
