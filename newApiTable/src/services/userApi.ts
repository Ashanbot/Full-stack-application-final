const API_URL = "http://localhost:3000"

export type UserGender = "male" | "female" | "other"

export type User = {
  _id?: string
  email: string
  firstName?: string
  lastName?: string
  birthDate?: string
  gender?: UserGender
  image?: string
  imageKey?: string
}

export const userApi = {
  getAll: async (page = 1, limit = 10): Promise<{
    users: User[]
    total: number
    page: number
    pageSize: number
    totalPages: number
  }> => {
    try {
      console.log('🚀 Frontend API call:', { page, limit })
      const url = `${API_URL}/users?page=${page}&limit=${limit}`
      console.log('🚀 API URL:', url)
      const res = await fetch(url, {
        credentials: 'include'
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to fetch users')
      }
      const data = await res.json()
      console.log('🚀 API Response:', data)
      return data
    } catch (error) {
      console.error('Get all users error:', error)
      throw error
    }
  },

  create: async (userData: FormData | Omit<User, '_id'>): Promise<User> => {
    try {
      const isFormData = userData instanceof FormData
      const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        credentials: 'include',
        headers: isFormData ? {} : { "Content-Type": "application/json" },
        body: isFormData ? userData : JSON.stringify(userData)
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create user')
      }
      return data
    } catch (error) {
      console.error('Create user error:', error)
      throw error
    }
  },

  update: async (id: string, userData: FormData | Partial<Omit<User, '_id'>>): Promise<User> => {
    try {
      const isFormData = userData instanceof FormData
      const res = await fetch(`${API_URL}/users/${id}`, {
        method: "PUT",
        credentials: 'include',
        headers: isFormData ? {} : { "Content-Type": "application/json" },
        body: isFormData ? userData : JSON.stringify(userData)
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update user')
      }
      return data
    } catch (error) {
      console.error('Update user error:', error)
      throw error
    }
  },

  delete: async (id: string): Promise<{ message: string }> => {
    try {
      const res = await fetch(`${API_URL}/users/${id}`, { 
        method: "DELETE",
        credentials: 'include'
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete user')
      }
      return data
    } catch (error) {
      console.error('Delete user error:', error)
      throw error
    }
  },

  getById: async (id: string): Promise<User> => {
    try {
      const res = await fetch(`${API_URL}/users/${id}`, {
        credentials: 'include'
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to fetch user')
      }
      return res.json()
    } catch (error) {
      console.error('Get user by ID error:', error)
      throw error
    }
  }
}