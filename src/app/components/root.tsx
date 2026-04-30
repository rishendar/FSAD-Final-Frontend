import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { Palette, Home, Image, Map, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/auth-context';

export function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardRoute = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'artist') return '/artist';
    if (user?.role === 'curator') return '/curator';
    return '/gallery';
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <Palette className="w-8 h-8 text-purple-600" />
              <span className="text-xl font-semibold text-gray-900">ArtGallery</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link 
                to="/" 
                className={`flex items-center gap-2 text-sm transition-colors ${
                  location.pathname === '/' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
              <Link 
                to="/gallery" 
                className={`flex items-center gap-2 text-sm transition-colors ${
                  location.pathname === '/gallery' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <Image className="w-4 h-4" />
                Gallery
              </Link>
              <Link 
                to="/virtual-tour" 
                className={`flex items-center gap-2 text-sm transition-colors ${
                  location.pathname === '/virtual-tour' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <Map className="w-4 h-4" />
                Virtual Tour
              </Link>
              {isAuthenticated && (
                <Link 
                  to={getDashboardRoute()} 
                  className={`flex items-center gap-2 text-sm transition-colors ${
                    location.pathname.includes('admin') || 
                    location.pathname.includes('artist') || 
                    location.pathname.includes('curator') 
                      ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              )}
            </nav>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 hidden md:block">
                    {user?.name} ({user?.role})
                  </span>
                  <Button onClick={handleLogout} variant="outline" size="sm">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button onClick={() => navigate('/login')} variant="default" size="sm">
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">About Us</h3>
              <p className="text-sm text-gray-600">
                Discover and appreciate art from around the world in our virtual gallery space.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/gallery" className="hover:text-purple-600">Browse Gallery</Link></li>
                <li><Link to="/virtual-tour" className="hover:text-purple-600">Virtual Tours</Link></li>
                <li><Link to="/login" className="hover:text-purple-600">Artist Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact</h3>
              <p className="text-sm text-gray-600">
                Email: info@artgallery.com<br />
                Phone: (555) 123-4567
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
            © 2026 ArtGallery. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
