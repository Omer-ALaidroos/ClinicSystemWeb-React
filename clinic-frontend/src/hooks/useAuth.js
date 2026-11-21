/**
 * useAuth Hook
 * Manages login mutation, auth state, and logout.
 * Uses TanStack React Query for server state.
 */

import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { useCallback, useMemo } from 'react';
import { loginUser } from '../features/login/api/authApi';
import { extractTokenFromResponse, extractRoleFromToken } from '../utils/jwt';
import {
  setToken,
  setUserRole,
  setUser,
  clearAuth,
  isAuthenticated,
  getUserRole,
} from '../utils/storage';
import { getDashboardPath } from '../constants/roles';

export function useAuth() {
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: ({ email, password }) => loginUser(email, password),
    onSuccess: (response, variables) => {
      const { selectedRole } = variables;

      // Check for wrapped failure (HTTP 200 but internal isSuccess: false)
      if (
        response?.isSuccess === false ||
        response?.IsSuccess === false ||
        response?.success === false ||
        response?.Success === false ||
        response?.succeeded === false ||
        response?.Succeeded === false
      ) {
        const failMessage =
          response.message ||
          response.Message ||
          response.error ||
          response.Error ||
          'فشل تسجيل الدخول. يرجى التحقق من صحة البيانات.';
        throw new Error(failMessage);
      }

      // Extract token
      const token = extractTokenFromResponse(response);
      if (!token) {
        console.error('[useAuth] Unable to locate token in response:', response);
        throw new Error(
          'تم استقبال استجابة من الخادم ولكن لم يتم العثور على رمز المصادقة (Token).'
        );
      }

      setToken(token);

      // Resolve role (priority: response → token → UI tab)
      const tokenRole = extractRoleFromToken(token);
      const resolvedRole =
        response?.role ||
        response?.Role ||
        response?.user?.role ||
        response?.User?.Role ||
        response?.data?.role ||
        response?.Data?.Role ||
        tokenRole ||
        selectedRole;
      const normalizedRole = Array.isArray(resolvedRole)
        ? resolvedRole[0]
        : resolvedRole;
      setUserRole(normalizedRole);

      // Save user details
      const userDetails =
        response?.user ||
        response?.User ||
        response?.data?.user ||
        response?.Data?.User ||
        (response?.email || response?.Email
          ? {
              email: response.email || response.Email,
              name: response.name || response.Name,
            }
          : null);
      if (userDetails) setUser(userDetails);

      // Navigate to role dashboard
      const dashboardPath = getDashboardPath(normalizedRole);
      setTimeout(() => navigate(dashboardPath), 400);
    },
  });

  const logout = useCallback(() => {
    clearAuth();
    navigate('/');
  }, [navigate]);

  const authState = useMemo(
    () => ({
      isAuthenticated: isAuthenticated(),
      userRole: getUserRole(),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loginMutation.isSuccess]
  );

  return {
    login: loginMutation.mutate,
    loginAsync: loginMutation.mutateAsync,
    isLoading: loginMutation.isPending,
    error: loginMutation.error,
    isError: loginMutation.isError,
    isSuccess: loginMutation.isSuccess,
    reset: loginMutation.reset,
    logout,
    ...authState,
  };
}
