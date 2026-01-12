export type Role = 'Student' | 'Instructor' | 'College Authority' | 'System Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthState {
  user: User | null;
  token: string | null;
}