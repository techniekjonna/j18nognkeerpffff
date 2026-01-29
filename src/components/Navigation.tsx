import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavigationProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export default function Navigation({ cartItemCount = 0, onCartClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const getDashboardLink = () => {
    if (!user) return '/login';

    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'artist':
        return '/artist/dashboard';
      case 'user':
        return '/customer/dashboard';
      default:
        return '/login';
    }
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (user?.displayName) {
      return user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return 'U';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-30">
      <div className="w-full pl-4 pr-4 py-5">
        <div className="flex items-center justify-between">
          {/* Logo en tekst - helemaal links tegen de rand */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/Logo.png"
              alt="Jonna Rincon"
              className="w-20 h-20 group-hover:scale-110 transition-all duration-300"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(147, 51, 234, 0.8)) drop-shadow(0 0 40px rgba(236, 72, 153, 0.6)) drop-shadow(0 0 60px rgba(147, 51, 234, 0.4))',
              }}
            />
            <span
              className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text"
              style={{
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 20px rgba(147, 51, 234, 0.9), 0 0 40px rgba(236, 72, 153, 0.7), 0 0 60px rgba(147, 51, 234, 0.5), 0 0 80px rgba(236, 72, 153, 0.3)',
              }}
            >
              JONNA RINCON
            </span>
          </Link>

          {/* Buttons - helemaal rechts: Profiel cirkel + Winkelmandje + Hamburger menu */}
          <div className="flex items-center gap-4">
            {/* Profile Circle - altijd zichtbaar */}
            {user ? (
              <Link
                to={getDashboardLink()}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-sm hover:scale-110 transition-all duration-300 neon-border-subtle hover:neon-border"
                title={user.displayName || user.email || 'Profile'}
              >
                {getUserInitials()}
              </Link>
            ) : (
              <Link
                to="/login"
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-purple-400 hover:text-purple-300 hover:scale-110 transition-all duration-300 neon-border-subtle hover:neon-border"
                title="Login"
              >
                <User className="w-6 h-6" />
              </Link>
            )}

            {/* Winkelmandje */}
            {onCartClick && (
              <button
                onClick={onCartClick}
                className="relative p-3 glass rounded-full neon-border-subtle hover:neon-border transition-all hover:scale-110 active:scale-95 group/cart"
              >
                <ShoppingCart className="w-6 h-6 group-hover/cart:animate-pulse" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-7 h-7 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-xs font-black neon-border-subtle animate-pulse">
                    {cartItemCount}
                  </span>
                )}
              </button>
            )}

            {/* Hamburger menu - nu ook zichtbaar op desktop */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 glass rounded-full neon-border-subtle hover:neon-border transition-all hover:scale-110 active:scale-95"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu - Desktop: Centraal pop-up, Mobile: dropdown van boven */}
        {isMenuOpen && (
          <>
            {/* Desktop Menu - Centraal Pop-up */}
            <div className="hidden md:block">
              {/* Overlay */}
              <div 
                className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] animate-fade-in"
                onClick={() => setIsMenuOpen(false)}
              ></div>
              
              {/* Centraal Pop-up Menu */}
              <div className="fixed inset-0 z-[110] flex items-center justify-center p-8 pointer-events-none">
                <div className="pointer-events-auto bg-black/80 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl shadow-2xl max-w-5xl w-full animate-scale-in overflow-hidden">
                  <div className="grid grid-cols-2 min-h-[600px]">
                    {/* Linkerkant - Afbeelding */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/30 to-black flex items-center justify-center">
                      {/* Placeholder - vervang dit pad later met jouw afbeelding */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                            <span className="text-6xl font-black text-white">JR</span>
                          </div>
                          <p className="text-purple-300 text-sm">Upload jouw afbeelding hier</p>
                        </div>
                      </div>
                      {/* Uncomment deze regel als je de afbeelding hebt geüpload:
                      <img 
                        src="/menu-artist-image.jpg" 
                        alt="Jonna Rincon" 
                        className="w-full h-full object-cover object-center"
                      />
                      */}
                    </div>

                    {/* Rechterkant - Menu Items */}
                    <div className="flex flex-col p-12 justify-center">
                      {/* Close Button */}
                      <button
                        onClick={() => setIsMenuOpen(false)}
                        className="absolute top-8 right-8 p-3 glass rounded-full neon-border-subtle hover:neon-border transition-all hover:scale-110 hover:rotate-90"
                      >
                        <X className="w-6 h-6 text-white" />
                      </button>

                      {/* Menu Items */}
                      <div className="flex flex-col gap-6">
                        <Link
                          to="/"
                          onClick={() => setIsMenuOpen(false)}
                          className="text-white hover:text-purple-400 transition-all font-black text-4xl hover:translate-x-4 transform duration-300"
                        >
                          Home
                        </Link>
                        <Link
                          to="/shop/beats"
                          onClick={() => setIsMenuOpen(false)}
                          className="text-white hover:text-purple-400 transition-all font-black text-4xl hover:translate-x-4 transform duration-300"
                        >
                          Shop
                        </Link>
                        
                        <div className="border-t-2 border-purple-500/30 my-4"></div>
                        
                        {user ? (
                          <>
                            <Link
                              to={getDashboardLink()}
                              onClick={() => setIsMenuOpen(false)}
                              className="text-white hover:text-purple-400 transition-all font-black text-4xl hover:translate-x-4 transform duration-300"
                            >
                              Dashboard
                            </Link>
                            <button
                              onClick={() => {
                                setIsMenuOpen(false);
                                handleSignOut();
                              }}
                              className="text-white hover:text-red-400 transition-all font-black text-4xl text-left hover:translate-x-4 transform duration-300"
                            >
                              Sign Out
                            </button>
                          </>
                        ) : (
                          <Link
                            to="/register"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-white hover:text-purple-400 transition-all font-black text-4xl hover:translate-x-4 transform duration-300"
                          >
                            Sign Up
                          </Link>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="mt-auto pt-8">
                        <p className="text-sm text-gray-500">
                          © 2025 Jonna Rincon
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Menu - Dropdown van boven */}
            <div className="md:hidden mt-4 pt-4 border-t border-purple-500/30">
              <div className="flex flex-col gap-4">
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white hover:text-purple-400 transition-colors font-medium py-2"
                >
                  Home
                </Link>
                <Link
                  to="/shop/beats"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white hover:text-purple-400 transition-colors font-medium py-2"
                >
                  Shop
                </Link>
                
                {user ? (
                  <>
                    <Link
                      to={getDashboardLink()}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-white hover:text-purple-400 transition-colors font-medium py-2"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleSignOut();
                      }}
                      className="text-white hover:text-purple-400 transition-colors font-medium text-left py-2"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white hover:text-purple-400 transition-colors font-medium py-2"
                  >
                    Sign Up
                  </Link>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}