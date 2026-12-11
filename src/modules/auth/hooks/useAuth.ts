import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import { authTokenStorage } from '@/lib/api/AuthTokenStorage';
import { authApi } from '@/modules/auth/api/AuthApi';

const CURRENT_USER_QUERY_KEY = ['auth', 'currentUser'];

export interface LogoutRedirectState {
  hasLoggedOut: boolean;
}

export const useAuth = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const currentUserQuery = useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: () => authApi.fetchProfile(),
    enabled: authTokenStorage.refreshToken !== null,
    staleTime: Infinity,
  });

  const googleLoginMutation = useMutation({
    mutationFn: (googleCredential: string) =>
      authApi.loginWithGoogle(googleCredential),
    onSuccess: user => {
      queryClient.invalidateQueries();
      queryClient.setQueryData(CURRENT_USER_QUERY_KEY, user);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      queryClient.clear();
      const logoutRedirectState: LogoutRedirectState = { hasLoggedOut: true };
      navigate('/access', { state: logoutRedirectState });
    },
  });

  return {
    currentUser: currentUserQuery.data ?? null,
    isLoadingCurrentUser: currentUserQuery.isLoading,
    googleLoginMutation,
    logoutMutation,
  };
};
