export const USER_SESSION_KEY = "jm_user_session";
export const ADMIN_SESSION_KEY = "jm_admin_session";
export const ACTIVE_ROLE_KEY = "jm_active_role";

export function readSession(key) {
  try {
    const value = sessionStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function setActiveRole(role) {
  if (role === "user") {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    sessionStorage.setItem(ACTIVE_ROLE_KEY, "user");
  } else if (role === "admin") {
    sessionStorage.removeItem(USER_SESSION_KEY);
    sessionStorage.setItem(ACTIVE_ROLE_KEY, "admin");
  }
}

export function clearActiveRoleIfMine(role) {
  const activeRole = sessionStorage.getItem(ACTIVE_ROLE_KEY);

  if (activeRole === role) {
    sessionStorage.removeItem(ACTIVE_ROLE_KEY);
  }
}