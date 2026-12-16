import { authTokenStorage, type AuthTokenStorage } from '@/lib/api/AuthTokenStorage';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(`API request failed with status ${status}`);
    this.status = status;
    this.body = body;
  }

  get messages(): string[] {
    const collectMessages = (value: unknown): string[] => {
      if (typeof value === 'string') return [value];
      if (Array.isArray(value)) return value.flatMap(collectMessages);
      if (value && typeof value === 'object') {
        return Object.values(value).flatMap(collectMessages);
      }
      return [];
    };
    return collectMessages(this.body);
  }

  get fieldErrors(): Record<string, string> {
    const fieldErrors: Record<string, string> = {};
    const collectFieldErrors = (value: unknown, fieldPath: string) => {
      if (typeof value === 'string') {
        fieldErrors[fieldPath] ??= value;
      } else if (Array.isArray(value)) {
        value.forEach(item => collectFieldErrors(item, fieldPath));
      } else if (value && typeof value === 'object') {
        Object.entries(value).forEach(([key, nestedValue]) =>
          collectFieldErrors(nestedValue, fieldPath ? `${fieldPath}.${key}` : key)
        );
      }
    };
    collectFieldErrors(this.body, '');
    return fieldErrors;
  }

  static fieldErrorsOf(error: Error | null): Record<string, string> {
    return error instanceof ApiError ? error.fieldErrors : {};
  }
}

export class ApiClient {
  private readonly baseUrl: string;
  private readonly tokenStorage: AuthTokenStorage;
  private pendingAccessTokenRefresh: Promise<void> | null = null;

  constructor(baseUrl: string, tokenStorage: AuthTokenStorage) {
    this.baseUrl = baseUrl;
    this.tokenStorage = tokenStorage;
  }

  get<ResponseData>(path: string) {
    return this.request<ResponseData>('GET', path);
  }

  post<ResponseData>(path: string, body?: unknown) {
    return this.request<ResponseData>('POST', path, body);
  }

  put<ResponseData>(path: string, body: unknown) {
    return this.request<ResponseData>('PUT', path, body);
  }

  patch<ResponseData>(path: string, body: unknown) {
    return this.request<ResponseData>('PATCH', path, body);
  }

  delete<ResponseData = null>(path: string) {
    return this.request<ResponseData>('DELETE', path);
  }

  private async request<ResponseData>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    isRetryAfterRefresh = false
  ): Promise<ResponseData> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: this.buildHeaders(body),
      body: body instanceof FormData ? body : JSON.stringify(body),
    });

    const canRefreshAccessToken =
      response.status === 401 &&
      !isRetryAfterRefresh &&
      this.tokenStorage.refreshToken !== null;
    if (canRefreshAccessToken) {
      await this.refreshAccessToken();
      return this.request<ResponseData>(method, path, body, true);
    }

    const responseBody = await this.parseBody(response);
    if (!response.ok) throw new ApiError(response.status, responseBody);
    return responseBody as ResponseData;
  }

  private buildHeaders(body: unknown): HeadersInit {
    const headers: Record<string, string> = {};
    if (!(body instanceof FormData)) headers['Content-Type'] = 'application/json';
    const accessToken = this.tokenStorage.accessToken;
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    return headers;
  }

  private refreshAccessToken(): Promise<void> {
    this.pendingAccessTokenRefresh ??= this.requestNewAccessToken().finally(
      () => {
        this.pendingAccessTokenRefresh = null;
      }
    );
    return this.pendingAccessTokenRefresh;
  }

  private async requestNewAccessToken() {
    const response = await fetch(`${this.baseUrl}/auth/token/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: this.tokenStorage.refreshToken }),
    });
    const responseBody = await this.parseBody(response);

    if (!response.ok) {
      this.tokenStorage.clear();
      throw new ApiError(response.status, responseBody);
    }

    const { access } = responseBody as { access: string };
    this.tokenStorage.saveAccessToken(access);
  }

  private async parseBody(response: Response): Promise<unknown> {
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }
}

export const apiClient = new ApiClient(
  import.meta.env.VITE_API_URL,
  authTokenStorage
);
