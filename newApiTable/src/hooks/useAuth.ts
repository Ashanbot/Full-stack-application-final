import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authApi, RegisterData, LoginData } from '@/services/authApi'

export const useRegister = () => {
  return useMutation({
    mutationFn: (userData: RegisterData) => authApi.register(userData),
  })
}

export const useLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (userData: LoginData) => authApi.login(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth'] })
    }
  })
}

export const useLogout = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      queryClient.clear()
    }
  })
}

export const useAuthCheck = () => {
  return useQuery({
    queryKey: ['auth', 'check'],
    queryFn: () => authApi.checkAuth(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useProfile = () => {
  return useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: () => authApi.getProfile(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export const useChangePassword = () => {
  return useMutation({
    mutationFn: async (data: { currentPassword: string; newPassword: string }) => {
      const response = await fetch('http://localhost:3000/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data)
      })
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to change password')
      }
      return response.json()
    }
  })
}