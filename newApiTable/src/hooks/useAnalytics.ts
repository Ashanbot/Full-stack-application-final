import { useQuery } from '@tanstack/react-query'
import { analyticsApi } from '@/services/analyticsApi'

export const useUserAnalytics = () => {
  return useQuery({
    queryKey: ['analytics', 'users'],
    queryFn: () => analyticsApi.getUserAnalytics(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}