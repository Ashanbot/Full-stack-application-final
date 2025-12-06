const API_URL = "http://localhost:3000";

export interface UserAnalytics {
  totalUsers: number;
  genderStats: Array<{ _id: string; count: number }>;
  userGrowth: Array<{ _id: { year: number; month: number }; count: number }>;
}

export const analyticsApi = {
  getUserAnalytics: async (): Promise<UserAnalytics> => {
    try {
      const res = await fetch(`${API_URL}/auth/analytics`);
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to fetch analytics');
      }
      return res.json();
    } catch (error) {
      console.error('Get analytics error:', error);
      throw error;
    }
  }
};