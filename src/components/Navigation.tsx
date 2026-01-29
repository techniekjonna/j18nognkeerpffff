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
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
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

  const handleAuthClick = () => {
    if (user) {
      navigate(getDashboardLink());
    } else {
      setAuthMode('login');
      setIsAuthModalOpen(true);
    }
  };

  const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'signup' : 'login');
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
              <button
                onClick={handleAuthClick}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-purple-400 hover:text-purple-300 hover:scale-110 transition-all duration-300 neon-border-subtle hover:neon-border"
                title="Login"
              >
                <User className="w-6 h-6" />
              </button>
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

        {/* Auth Modal - Login/Signup Pop-up */}
        {isAuthModalOpen && (
          <>
            {/* Overlay - Lichter met meer blur */}
            <div 
              className="fixed inset-0 bg-black/30 backdrop-blur-xl z-[120] transition-opacity duration-300"
              style={{ animation: 'fade-in 0.3s ease-out' }}
              onClick={() => setIsAuthModalOpen(false)}
            ></div>
            
            {/* Auth Modal */}
            <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 pointer-events-none">
              <div className="pointer-events-auto bg-black/80 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transition-all duration-300 ease-out" style={{ animation: 'scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                <div className="p-8">
                  {/* Close Button */}
                  <button
                    onClick={() => setIsAuthModalOpen(false)}
                    className="absolute top-6 right-6 p-2 glass rounded-full neon-border-subtle hover:neon-border transition-all hover:scale-110 hover:rotate-90"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>

                  {/* Title */}
                  <h2 className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8">
                    {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                  </h2>

                  {/* Form */}
                  <form className="flex flex-col gap-5">
                    {authMode === 'signup' && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-white/5 border-2 border-purple-500/30 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-all"
                          placeholder="Your name"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 bg-white/5 border-2 border-purple-500/30 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Password
                      </label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 bg-white/5 border-2 border-purple-500/30 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-all"
                        placeholder="••••••••"
                      />
                    </div>

                    {authMode === 'login' && (
                      <div className="flex justify-end">
                        <a href="#" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                          Forgot password?
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                      {authMode === 'login' ? 'Sign In' : 'Create Account'}
                    </button>
                  </form>

                  {/* Toggle Auth Mode */}
                  <div className="mt-6 text-center">
                    <p className="text-gray-400 text-sm">
                      {authMode === 'login' ? (
                        <>
                          Don't have an account?{' '}
                          <button
                            onClick={toggleAuthMode}
                            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                          >
                            Create one
                          </button>
                        </>
                      ) : (
                        <>
                          Already have an account?{' '}
                          <button
                            onClick={toggleAuthMode}
                            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                          >
                            Sign in
                          </button>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Menu - Desktop: Centraal pop-up, Mobile: dropdown van boven */}
        {isMenuOpen && (
          <>
            {/* Desktop Menu - Centraal Pop-up */}
            <div className="hidden md:block">
              {/* Overlay - Lichter met meer blur */}
              <div 
                className="fixed inset-0 bg-black/30 backdrop-blur-xl z-[100] transition-opacity duration-300"
                style={{ animation: 'fade-in 0.3s ease-out' }}
                onClick={() => setIsMenuOpen(false)}
              ></div>
              
              {/* Centraal Pop-up Menu */}
              <div className="fixed inset-0 z-[110] flex items-center justify-center p-8 pointer-events-none">
                <div className="pointer-events-auto bg-black/80 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl shadow-2xl max-w-5xl w-full overflow-hidden transition-all duration-300 ease-out" style={{ animation: 'scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                  <div className="grid grid-cols-2 min-h-[600px]">
                    {/* Linkerkant - Afbeelding */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/30 to-black">
                      <img 
                        src="/menu-artist-image.png" 
                        alt="Jonna Rincon" 
                        className="w-full h-full object-cover scale-125"
                        style={{
                          objectPosition: 'center 40%',
                          filter: 'brightness(0.9) contrast(1.1)',
                          minHeight: '600px'
                        }}
                      />
                      {/* Gradient overlay voor betere tekst leesbaarheid */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/40"></div>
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

            {/* Mobile Menu - Ook centraal pop-up */}
            <div className="md:hidden">
              {/* Overlay - Lichter met meer blur */}
              <div 
                className="fixed inset-0 bg-black/25 backdrop-blur-xl z-[100] transition-opacity duration-300"
                style={{ animation: 'fade-in 0.3s ease-out' }}
                onClick={() => setIsMenuOpen(false)}
              ></div>
              
              {/* Centraal Pop-up Menu - Mobile versie - Strakker */}
              <div className="fixed inset-0 z-[110] flex items-center justify-center pointer-events-none">
                <div className="pointer-events-auto bg-black/90 backdrop-blur-2xl border border-purple-500/20 rounded-2xl shadow-2xl w-[92%] max-w-lg max-h-[85vh] overflow-hidden flex flex-col transition-all duration-300 ease-out" style={{ animation: 'scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                  {/* Bovenkant - Grotere Hero Afbeelding */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/20 to-black flex-shrink-0" style={{height: '45vh'}}>
                    <img 
                      src="/menu-artist-image.png" 
                      alt="Jonna Rincon" 
                      className="w-full h-full object-cover object-center"
                      style={{
                        objectPosition: 'center 35%',
                        filter: 'brightness(0.85) contrast(1.15) saturate(1.1)'
                      }}
                    />
                    {/* Subtiele gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80"></div>
                    
                    {/* Close Button - minimalistisch */}
                    <button
                      onClick={() => setIsMenuOpen(false)}
                      className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 hover:border-white/20 transition-all"
                    >
                      <X className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </button>
                  </div>

                  {/* Onderkant - Menu Items - Gecentreerd en Strak */}
                  <div className="flex-1 flex flex-col justify-center px-10 py-8 overflow-y-auto">
                    {/* Menu Items - Gecentreerd */}
                    <div className="flex flex-col items-center gap-6 text-center">
                      <Link
                        to="/"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-white hover:text-purple-400 transition-all font-black text-3xl tracking-tight hover:scale-105 transform duration-200"
                      >
                        Home
                      </Link>
                      <Link
                        to="/shop/beats"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-white hover:text-purple-400 transition-all font-black text-3xl tracking-tight hover:scale-105 transform duration-200"
                      >
                        Shop
                      </Link>
                      
                      <div className="w-16 border-t border-purple-500/30 my-2"></div>
                      
                      {user ? (
                        <>
                          <Link
                            to={getDashboardLink()}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-white hover:text-purple-400 transition-all font-black text-3xl tracking-tight hover:scale-105 transform duration-200"
                          >
                            Dashboard
                          </Link>
                          <button
                            onClick={() => {
                              setIsMenuOpen(false);
                              handleSignOut();
                            }}
                            className="text-white/80 hover:text-red-400 transition-all font-bold text-xl tracking-tight hover:scale-105 transform duration-200"
                          >
                            Sign Out
                          </button>
                        </>
                      ) : (
                        <Link
                          to="/register"
                          onClick={() => setIsMenuOpen(false)}
                          className="text-white hover:text-purple-400 transition-all font-black text-3xl tracking-tight hover:scale-105 transform duration-200"
                        >
                          Sign Up
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Footer - Minimaal */}
                  <div className="flex-shrink-0 py-5 border-t border-white/5">
                    <p className="text-xs text-gray-500 text-center font-medium tracking-wide">
                      © 2025 JONNA RINCON
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}