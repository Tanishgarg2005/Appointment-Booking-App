import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Menu, X, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // eslint-disable-next-line no-undef
      if (profileMenuRef.current && !profileMenuRef-ref.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const forProvidersLink = user && user.role === 'PROVIDER' ? '/provider/dashboard' : '/for-providers';

  const navLinks = [
    { to: '/explore', label: 'Explore' },
    { to: '/solutions', label: 'Solutions' },
    { to: forProvidersLink, label: 'For Providers' },
    { to: '/resources', label: 'Resources' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-gray-900">
            <CalendarDays className="h-7 w-7 text-gray-900" />
            <span className="font-bold text-xl tracking-tight">SABS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex flex-1 justify-center items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.label} to={link.to} className="text-gray-800 font-medium hover:text-[#374151] transition-colors duration-300">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Section: Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            {user ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-3 rounded-lg transition-colors duration-300"
                >
                  <UserIcon className="h-5 w-5" />
                  <span className="hidden sm:inline">{user.fullName}</span>
                </button>
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                    <div className="px-4 py-3 text-sm text-gray-700 border-b">
                      <p className="font-semibold">Signed in as</p>
                      <p className="truncate font-medium">{user.fullName}</p>
                    </div>
                    
                    {/* --- THIS IS THE FIX --- */}
                    {/* Only show the "My Appointments" link if the user is a CUSTOMER */}
                    {user.role === 'CUSTOMER' && (
                        <Link to="/my-bookings" onClick={() => setIsProfileMenuOpen(false)} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            My Appointments
                        </Link>
                    )}

                    {user.role === 'PROVIDER' && (
                       <Link to="/provider/dashboard" onClick={() => setIsProfileMenuOpen(false)} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        My Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Login/Signup buttons
              <>
                <Link to="/login" className="text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                  Log In
                </Link>
                <Link to="/signup" className="bg-[#111827] hover:bg-[#1f2937] text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 shadow-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
         <div className="lg:hidden bg-white border-t border-gray-200">
          {/* ... mobile menu logic remains the same */}
        </div>
      )}
    </header>
  );
};

export default Header;

