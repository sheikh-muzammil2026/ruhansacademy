export const AUTH_ROUTES = Object.freeze({
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  dashboard: "/dashboard",
  adminDashboard: "/dashboard/admin",
});

export const BETTER_AUTH_COOKIES = Object.freeze([
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
]);
