export type UserType = 'postal' | 'thirdParty';

export interface User {
  id: string;
  email: string;
  name: string;
  userType: UserType;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}