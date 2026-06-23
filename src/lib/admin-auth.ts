const AUTH_KEY = "tj_admin_auth";
const PASSWORD = "Working925165@#$";
const isBrowser = typeof window !== "undefined";

export function isAdminLoggedIn(): boolean {
  if (!isBrowser) return false;
  return localStorage.getItem(AUTH_KEY) === "true";
}

export function adminLogin(password: string): boolean {
  if (!isBrowser) return false;
  if (password === PASSWORD) {
    localStorage.setItem(AUTH_KEY, "true");
    return true;
  }
  return false;
}

export function adminLogout(): void {
  if (!isBrowser) return;
  localStorage.removeItem(AUTH_KEY);
}
