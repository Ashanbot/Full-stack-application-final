import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { authApi } from '@/services/authApi';
import { UserReportPage } from '@/pages/UserReport/UserReportPage';
import { UsersPage } from '@/pages/Users/UsersPage';
import { ProductsPage } from '@/pages/Products/ProductsPage';
import { Profile } from '@/pages/Profile/Profile';
import { FeedbackPage } from '@/pages/Feedback/FeedbackPage';

export function AuthNav() {
  const [user, setUser] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('products');
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await authApi.checkAuth();
      if (response.authenticated) {
        console.log('🔍 User data:', response.user);
        console.log('🔍 User role:', response.user.role);
        setUser(response.user);
        setIsAuthenticated(true);
        // Set default tab based on user role
        if (response.user.userType === 'customer' || response.user.userType === 'worker') {
          console.log('👤 Customer/Worker detected - setting products tab');
          setActiveTab('products');
        } else {
          console.log('👨‍💼 Admin detected - setting user-report tab');
          setActiveTab('user-report');
        }
      }
    } catch (error) {
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
      setUser(null);
      setIsAuthenticated(false);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="flex h-screen">
      <nav className="w-64 h-screen border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="p-4">
          <Link to="/" className="text-xl font-bold block mb-8">
            {user?.userType === 'customer' || user?.userType === 'worker' ? 'Dashboard' : 'Admin Panel'}
          </Link>
          
          {isAuthenticated && (
            <div className="space-y-2 mb-8">
              {(() => {
                console.log('🔍 Checking tab visibility - user userType:', user?.userType);
                console.log('🔍 Is customer or worker?', user?.userType === 'customer' || user?.userType === 'worker');
                return user?.userType !== 'customer' && user?.userType !== 'worker';
              })() && (
                <>
                  <button 
                    onClick={() => setActiveTab('user-report')} 
                    className={`block w-full text-left px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground rounded-md ${activeTab === 'user-report' ? 'bg-accent text-accent-foreground' : ''}`}
                  >
                    User Report
                  </button>
                  <button 
                    onClick={() => setActiveTab('users')} 
                    className={`block w-full text-left px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground rounded-md ${activeTab === 'users' ? 'bg-accent text-accent-foreground' : ''}`}
                  >
                    User Table
                  </button>
                </>
              )}
              <button 
                onClick={() => setActiveTab('products')} 
                className={`block w-full text-left px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground rounded-md ${activeTab === 'products' ? 'bg-accent text-accent-foreground' : ''}`}
              >
                Product Table
              </button>
              {user?.userType !== 'admin' && (
                <button 
                  onClick={() => setActiveTab('feedback')} 
                  className={`block w-full text-left px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground rounded-md ${activeTab === 'feedback' ? 'bg-accent text-accent-foreground' : ''}`}
                >
                  Feedback
                </button>
              )}
            </div>
          )}

          <div className="absolute bottom-4 left-4 right-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start">
                    <Avatar className="h-6 w-6 mr-2">
                      <AvatarFallback>
                        {user?.firstName?.[0]?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    {user?.firstName || 'User'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuItem onClick={() => setActiveTab('profile')}>
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="space-y-2">
                <Button variant="ghost" className="w-full" asChild>
                  <Link to="/login">Login</Link>
                </Button>
                <Button className="w-full" asChild>
                  <Link to="/register">Register</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </nav>
      
      <main className="flex-1 overflow-auto">
        {isAuthenticated ? (
          <div>
            {user?.userType !== 'customer' && user?.userType !== 'worker' && activeTab === 'user-report' && <UserReportPage />}
            {user?.userType !== 'customer' && user?.userType !== 'worker' && activeTab === 'users' && <UsersPage />}
            {activeTab === 'products' && <ProductsPage />}
            {activeTab === 'profile' && <Profile />}
            {activeTab === 'feedback' && user?.userType !== 'admin' && <FeedbackPage />}
          </div>
        ) : (
          <div className="p-6">
            <h1 className="text-3xl font-bold">Welcome to Admin Panel</h1>
            <p className="mt-4">Please login to access the dashboard.</p>
          </div>
        )}
      </main>
    </div>
  );
}