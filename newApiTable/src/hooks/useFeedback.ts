import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { feedbackApi } from '@/services/feedbackApi'

export const useFeedbacks = () => {
  return useQuery({
    queryKey: ['feedbacks'],
    queryFn: () => feedbackApi.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useCreateFeedback = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (feedbackData: { content: string; rating: number }) => 
      feedbackApi.create(feedbackData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] })
    },
  })
}