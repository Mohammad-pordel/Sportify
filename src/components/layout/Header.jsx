// src/components/layout/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { getCurrentUser, logout, isAuthenticated, getCart } from '../../services/api';

// React Icons
import { 
  HiHome, 
  HiShoppingBag, 
  HiOutlineShoppingCart,
  HiOutlineSearch,
  HiOutlineUser,
  HiOutlineLogout,
  HiOutlineHeart,
  HiOutlineClipboardList,
  HiOutlinePhone,
  HiOutlineX,
  HiOutlineMenu,
  HiChevronDown,
  HiOutlineMail,
  HiOutlineUserGroup
} from 'react-icons/hi';
import { 
  FaStore, 
  FaHeadset,
  FaGift,
  FaTrophy,
  FaShippingFast
} from 'react-icons/fa';
import { MdOutlineSupportAgent } from 'react-icons/md';
import { BiTrendingUp } from 'react-icons/bi';
import { BsStar, BsClock } from 'react-icons/bs';

const Header = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuthenticatedState, setIsAuthenticatedState] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const userMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        const authStatus = await isAuthenticated();
        setIsAuthenticatedState(authStatus);
        
        if (authStatus) {
          const userData = await getCurrentUser();
          setUser(userData);
          const cartData = await getCart();
          setCartCount(cartData.itemCount || 0);
        } else {
          setUser(null);
          setCartCount(0);
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        setIsAuthenticatedState(false);
        setUser(null);
        setCartCount(0);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsUserMenuOpen(false);
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      setIsAuthenticatedState(false);
      setUser(null);
      setCartCount(0);
      setIsUserMenuOpen(false);
      setIsMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getUserDisplayName = () => {
    if (!user) return '';
    return user.user_metadata?.fullname || user.fullname || user.email?.split('@')[0] || 'کاربر';
  };

  const getAvatarInitial = () => {
    const name = getUserDisplayName();
    return name.charAt(0).toUpperCase();
  };

  const menuItems = [
    { name: 'خانه', path: '/', icon: HiHome },
    { name: 'فروشگاه', path: '/products', icon: FaStore },
    { name: 'ارتباط با ما', path: '/about', icon: MdOutlineSupportAgent }
  ];

  const quickActions = [
    { name: 'محصولات ویژه', icon: FaTrophy, path: '/products?special=true' },
    { name: 'پرفروش‌ها', icon: BiTrendingUp, path: '/products?trending=true' },
    { name: 'تخفیف‌ها', icon: FaGift, path: '/products?discount=true' },
    { name: 'ارسال سریع', icon: FaShippingFast, path: '/shipping' }
  ];

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Glass Header - Gray Theme */}
      <div className={`transition-all duration-500 ${
        scrolled 
          ? 'bg-gray-900/95 backdrop-blur-xl shadow-2xl border-b border-gray-700/50' 
          : 'bg-gray-800/70 backdrop-blur-md border-b border-gray-700/30'
      }`}>
        <div className="container mx-auto px-4">
          <div  className="flex flex-row-reverse md:flex-row items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="relative w-8 h-8 md:w-10 md:h-10">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full blur-sm opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <img 
                  src="./images/product/logo.jpg" 
                  alt="فروشگاه ورزشی"
                  className="relative object-cover w-full h-full rounded-full ring-2 ring-yellow-400/50 group-hover:ring-yellow-300 transition-all duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/40x40/374151/FBBF24?text=VS';
                  }}
                />
              </div>
              <div className="hidden sm:block">
                <span className="text-sm font-bold text-white block leading-tight">
                  ورزشی ولیعصر
                </span>
                <span className="text-[10px] text-gray-400 font-medium">🏆 فروشگاه تخصصی</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300
                    ${isActive 
                      ? 'bg-yellow-400/20 text-yellow-300 font-semibold border border-yellow-400/30' 
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.name}</span>
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3 md:gap-1">
              {/* Mobile Menu Button */}
<button
  onClick={() => setIsMenuOpen(!isMenuOpen)}
  className="lg:hidden p-2 rounded-full hover:bg-white/10 transition-all duration-200 relative flex-shrink-0"
  aria-label="منو"
>
  <div className="w-5 h-5 flex flex-col justify-center items-center gap-1">
    <span
      className={`block w-5 h-0.5 bg-gray-300 rounded-full transition-all duration-300 ${
        isMenuOpen ? 'rotate-45 translate-y-1.5 bg-yellow-400' : ''
      }`}
    />

    <span
      className={`block w-5 h-0.5 bg-gray-300 rounded-full transition-all duration-300 ${
        isMenuOpen ? 'opacity-0' : ''
      }`}
    />

    <span
      className={`block w-5 h-0.5 bg-gray-300 rounded-full transition-all duration-300 ${
        isMenuOpen ? '-rotate-45 -translate-y-1.5 bg-yellow-400' : ''
      }`}
    />
  </div>
</button>
 

              {/* Cart */}
 {/* Cart */}
{/* Cart */}
<NavLink  
  to="/cart"  
  className={({ isActive }) => `
    flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200 
    ${isActive 
      ? 'bg-yellow-400/20 text-yellow-300' 
      : 'text-gray-300 hover:bg-white/10 hover:text-white'
    }
    group
  `}
>
  <div className="relative">
    <HiOutlineShoppingCart className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
    {cartCount > 0 && (
      <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow-lg ring-2 ring-gray-800 animate-pulse">
        {cartCount > 9 ? '9+' : cartCount}
      </span>
    )}
  </div>
  <span className="text-sm font-medium hidden sm:inline">
    سبد خرید
  </span>
  {cartCount > 0 && (
    <span className="text-xs text-amber-400 font-semibold hidden sm:inline">
      ({cartCount})
    </span>
  )}
</NavLink>

              {/* Auth / User */}
              {loading ? (
                <div className="w-8 h-8 rounded-full border-2 border-yellow-400 border-t-transparent animate-spin"></div>
              ) : isAuthenticatedState ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-1.5 p-1 rounded-full hover:bg-white/10 transition-all duration-200 group"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center text-gray-900 font-bold text-xs shadow-lg group-hover:scale-105 transition-transform">
                      {getAvatarInitial()}
                    </div>
                    <HiChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden z-50 animate-slideDown">
                      <div className="p-4 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/80 to-gray-700/80">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center text-gray-900 font-bold text-lg shadow-lg">
                            {getAvatarInitial()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm">{getUserDisplayName()}</p>
                            <p className="text-gray-400 text-xs truncate">{user?.email}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-2">
                        <Link
                          to="/profile"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/10 rounded-xl transition-colors"
                        >
                          <HiOutlineUser className="w-5 h-5 text-gray-400" />
                          <span>پروفایل من</span>
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/10 rounded-xl transition-colors"
                        >
                          <HiOutlineClipboardList className="w-5 h-5 text-gray-400" />
                          <span>سفارشات</span>
                        </Link>
                        <Link
                          to="/wishlist"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/10 rounded-xl transition-colors"
                        >
                          <HiOutlineHeart className="w-5 h-5 text-gray-400" />
                          <span>علاقه‌مندی‌ها</span>
                        </Link>
                        <div className="border-t border-gray-700/50 my-1"></div>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-colors w-full"
                        >
                          <HiOutlineLogout className="w-5 h-5" />
                          <span>خروج از حساب</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/register"
                  className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <HiOutlineUser className="w-4 h-4" />
                  <span>ورود</span>
                </Link>
              )}

              {/* Menu Button */}

            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Slide Down from Top */}
      <div 
        ref={mobileMenuRef}
        className={`fixed top-0 left-0 right-0 bg-gray-900/98 rounded-b-3xl backdrop-blur-xl shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-40 ${
          isMenuOpen 
            ? 'translate-y-0 opacity-100 pointer-events-auto' 
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
        style={{ paddingTop: '30px', maxHeight: '100vh' }}
      >
        {/* Menu Header */}
        <div className="px-4 pb-4 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-400">منو</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <HiOutlineX className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* User Info */}
        {isAuthenticatedState && user ? (
          <div className="px-4 py-4 border-b border-gray-700/50">
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-800/80 to-gray-700/80 rounded-2xl border border-gray-700/30">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center text-gray-900 font-bold text-lg shadow-lg flex-shrink-0">
                {getAvatarInitial()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm">{getUserDisplayName()}</p>
                <p className="text-gray-400 text-xs truncate">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="text-red-400 text-sm font-medium px-3 py-1.5 rounded-xl hover:bg-red-500/10 transition-colors"
              >
                خروج
              </button>
            </div>
          </div>
        ) : (
          <div className="px-4 py-4 border-b border-gray-700/50">
            <Link
              to="/register"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between w-full p-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 rounded-2xl hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              <span className="font-semibold">ورود / ثبت نام</span>
              <HiOutlineUser className="w-5 h-5" />
            </Link>
          </div>
        )}

        {/* Quick Actions */}
        <div className="px-4 py-3 border-b border-gray-700/50">
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                to={action.path}
                onClick={() => setIsMenuOpen(false)}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-white/10 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center group-hover:scale-110 transition-transform border border-gray-600/50">
                  <action.icon className="w-5 h-5 text-yellow-400" />
                </div>
                <span className="text-[10px] text-gray-400 text-center leading-tight">{action.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 380px)' }}>
          {menuItems.map((item, index) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300
                ${isActive 
                  ? 'bg-yellow-400/20 text-yellow-300 font-semibold border border-yellow-400/30' 
                  : 'text-gray-300 hover:bg-white/10'
                }
                transform hover:scale-[1.02] active:scale-95
              `}
              style={{
                animationDelay: `${index * 50}ms`,
                animation: isMenuOpen ? 'slideIn 0.4s ease forwards' : 'none'
              }}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-sm">{item.name}</span>
            </NavLink>
          ))}

          {/* Additional Links */}
          <div className="mt-2 pt-2 border-t border-gray-700/50">
<NavLink
  to="/cart"
  onClick={() => setIsMenuOpen(false)}
  className={({ isActive }) => `
    flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 
    ${isActive
      ? 'bg-yellow-400/20 text-yellow-300 font-semibold border border-yellow-400/30'
      : 'text-gray-300 hover:bg-white/10'
    }
    transform hover:scale-[1.02] active:scale-95
  `}
>
  <HiOutlineShoppingCart className="w-6 h-6" />
  <span className="text-sm">سبد خرید</span>
  {cartCount > 0 && (
    <span className="mr-auto bg-yellow-400 text-gray-900 text-xs px-2.5 py-0.5 rounded-full font-bold">
      {cartCount}
    </span>
  )}
</NavLink>
            <Link
              to="/orders"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-300 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] active:scale-95"
            >
              <HiOutlineClipboardList className="w-6 h-6" />
              <span className="text-sm">سفارشات</span>
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-300 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] active:scale-95"
            >
              <HiOutlineHeart className="w-6 h-6" />
              <span className="text-sm">علاقه‌مندی‌ها</span>
            </Link>
          </div>

          {/* Support */}
          <div className="mt-2 pt-2 border-t border-gray-700/50">
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-800 to-gray-700 flex items-center justify-center border border-gray-600/50">
                <FaHeadset className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400">پشتیبانی ۲۴ ساعته</p>
                <p className="text-sm font-semibold text-white">۰۵۱-۳۷۲۵۶۴۷</p>
              </div>
              <BsStar className="w-4 h-4 text-yellow-400 mr-auto" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 mt-1 border-t border-gray-700/50">
            <span className="text-xs text-gray-500">نسخه ۲.۰.۱</span>
            <div className="flex items-center gap-1">
              <BsClock className="w-3 h-3 text-gray-500" />
              <span className="text-[10px] text-gray-500">پشتیبانی آنلاین</span>
            </div>
          </div>
        </nav>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity duration-500"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Animations */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.25s ease forwards;
        }
      `}</style>
    </header>
  );
};

export default Header;