export interface User {
  id?: string;
  userId?: string;
  username: string;
}

export interface AuthResponse {
  message?: string;
  user?: User;
  token?: string;
}
