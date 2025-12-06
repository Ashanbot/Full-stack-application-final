const API_URL = "http://localhost:3000"

// Helper function to get JWT token from cookies
export const getJWTToken = (): string | null => {
  const cookies = document.cookie.split(';')
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === 'token') {
      console.log('JWT Token from cookie:', value)
      return value
    }
  }
  console.log('No JWT token found in cookies')
  return null
}

export type RegisterData = {
  firstName: string
  lastName: string
  email: string
  mobile: string
  birthDate: string
  gender: string
  userType: string
}

export type LoginData = {
  email: string
  password: string
}

export type AuthResponse = {
  message: string
  token: string
  user: {
    id: string
    firstName: string
    lastName: string
    email: string
    mobile: string
    birthDate: string
    gender: string
    userType: string
  }
}

export const authApi = {
  register: async (userData: RegisterData): Promise<AuthResponse> => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify(userData)
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed')
      }
      return data
    } catch (error) {
      console.error('Register error:', error)
      throw error
    }
  },

  login: async (userData: LoginData): Promise<AuthResponse> => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify(userData)
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Login failed')
      }
      return data
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  logout: async (): Promise<{ message: string }> => {
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      credentials: 'include'
    })
    return res.json()
  },

  checkAuth: async (): Promise<{ authenticated: boolean; user?: any }> => {
    try {
      const res = await fetch(`${API_URL}/auth/check-auth`, {
        method: "GET",
        credentials: 'include'
      })
      return res.json()
    } catch (error) {
      return { authenticated: false }
    }
  },

  getTokenFromBackend: async (): Promise<string | null> => {
    try {
      const res = await fetch(`${API_URL}/auth/get-token`, {
        method: "GET",
        credentials: 'include'
      })
      const data = await res.json()
      if (!res.ok) {
        return null
      }
      return data.token
    } catch (error) {
      console.error('Get token error:', error)
      return null
    }
  },

  getProfile: async (): Promise<any> => {
    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: "GET",
        credentials: 'include'
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get profile')
      }
      return data
    } catch (error) {
      console.error('Get profile error:', error)
      throw error
    }
  },

  getTokenFromCookie: (): string | null => {
    const cookies = document.cookie.split(';')
    for (let cookie of cookies) {
      const [name, value] = cookie.trim().split('=')
      if (name === 'token') {
        return value
      }
    }
    return null
  }
}