const USER_KEY = "admin_user";
const TOKEN_KEY = "admin_token";

export const saveUser = (user: any, accessToken: string) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_KEY, accessToken);
};

export const getUser = () => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const removeUser = () => {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  const user = getUser();
  return user?.role === "ADMIN";
};