import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { authApi } from '@/services/authApi'

export const useAutoLogout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Skip auth check for login and register pages
    const authPages = ['/login', '/register']
    if (authPages.includes(location.pathname)) {
      return
    }

    const checkAuth = async () => {
      const result = await authApi.checkAuth()
      if (!result.authenticated) {
        console.log('🚪 Auto-logout: Token invalid/missing - redirecting to login')
        navigate('/login')
      }
    }

    checkAuth()
    const interval = setInterval(checkAuth, 15 * 60 * 1000) // Check every 5 minutes
    return () => clearInterval(interval)
  }, [navigate, location.pathname])
}