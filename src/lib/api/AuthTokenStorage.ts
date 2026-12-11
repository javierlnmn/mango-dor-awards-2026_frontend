export class AuthTokenStorage {
  private static readonly ACCESS_TOKEN_KEY = 'mango-dor.access-token';
  private static readonly REFRESH_TOKEN_KEY = 'mango-dor.refresh-token';

  get accessToken(): string | null {
    return localStorage.getItem(AuthTokenStorage.ACCESS_TOKEN_KEY);
  }

  get refreshToken(): string | null {
    return localStorage.getItem(AuthTokenStorage.REFRESH_TOKEN_KEY);
  }

  saveAccessToken(accessToken: string) {
    localStorage.setItem(AuthTokenStorage.ACCESS_TOKEN_KEY, accessToken);
  }

  saveTokens(accessToken: string, refreshToken: string) {
    this.saveAccessToken(accessToken);
    localStorage.setItem(AuthTokenStorage.REFRESH_TOKEN_KEY, refreshToken);
  }

  clear() {
    localStorage.removeItem(AuthTokenStorage.ACCESS_TOKEN_KEY);
    localStorage.removeItem(AuthTokenStorage.REFRESH_TOKEN_KEY);
  }
}

export const authTokenStorage = new AuthTokenStorage();
