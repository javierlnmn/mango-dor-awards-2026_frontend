import { apiClient } from '@/lib/api/ApiClient';
import { authTokenStorage } from '@/lib/api/AuthTokenStorage';

export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  date_joined: string;
  last_login: string | null;
  is_staff: boolean;
}

interface AuthSession {
  user: User;
  access: string;
  refresh: string;
}

export class AuthApi {
  async loginWithGoogle(googleCredential: string): Promise<User> {
    const session = await apiClient.post<AuthSession>('/auth/google-auth/', {
      credential: googleCredential,
    });
    authTokenStorage.saveTokens(session.access, session.refresh);
    return session.user;
  }

  fetchProfile() {
    return apiClient.get<User>('/auth/profile/');
  }

  async logout() {
    try {
      await apiClient.post('/auth/logout/', {
        refresh_token: authTokenStorage.refreshToken,
      });
    } finally {
      authTokenStorage.clear();
    }
  }
}

export const authApi = new AuthApi();
