import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import { 
  Search, 
  ShoppingCart, 
  User, 
  MapPin, 
  ChevronDown, 
  Menu, 
  X,
  Heart,
  Package,
  LogOut,
  Settings
} from 'lucide-react';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const categories = [
    { name: 'Whole Spices', href: '/products?category=spices' },
    { name: 'Powder Spices', href: '/products?category=powder' },
    { name: 'Dry Fruits', href: '/products?category=dryfruits' },
    { name: 'Dates', href: '/products?category=dates' },
    { name: 'Saffron', href: '/products?category=saffron' },
    { name: 'Shilajit', href: '/products?category=shilajit' },
    { name: 'Pulses', href: '/products?category=pulses' },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showUserMenu]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/login');
  };

  const isAdmin = user?.role?.toLowerCase() === 'admin' || user?.role === '1';

  return (
    <nav className='bg-[#131921] sticky top-0 z-50 shadow-md'>
      <div className='bg-[#131921] text-white'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='flex items-center justify-between py-2 gap-4'>
            <Link to='/' className='flex-shrink-0'>
              <div className='flex items-center gap-2'>
                <div className='text-2xl font-bold text-white'>
                  <span className='text-[#FF9900]'>Shefaaf</span>
                </div>
                <span className='text-xs text-gray-400'>.com</span>
              </div>
            </Link>

            <div className='hidden lg:flex items-center gap-1.5 cursor-pointer hover:outline hover:outline-1 hover:outline-white p-2 rounded transition-all'>
              <MapPin size={18} className='text-white' />
              <div className='text-xs'>
                <p className='text-gray-400 leading-tight'>Deliver to</p>
                <p className='font-semibold text-white leading-tight'>Kashmir 192231</p>
              </div>
            </div>

            <form onSubmit={handleSearch} className='flex-1 max-w-2xl hidden md:flex'>
              <div className='flex w-full'>
                <select className='bg-[#F3F3F3] text-[#333] px-3 py-2 text-sm rounded-l border-r-2 border-[#FF9900] focus:outline-none cursor-pointer'>
                  <option value='all'>All</option>
                  <option value='spices'>Spices</option>
                  <option value='dryfruits'>Dry Fruits</option>
                  <option value='saffron'>Saffron</option>
                  <option value='dates'>Dates</option>
                </select>
                <input
                  type='text'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder='Search for spices, dry fruits, saffron...'
                  className='flex-1 px-4 py-2 text-sm text-[#333] focus:outline-none'
                />
                <button
                  type='submit'
                  className='bg-[#FEBD69] hover:bg-[#FF9900] px-4 py-2 rounded-r transition-colors'
                >
                  <Search size={20} className='text-[#131921]' />
                </button>
              </div>
            </form>

            <div className='flex items-center gap-1'>
              {isAuthenticated ? (
                <div className='relative user-menu-container'>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className='hidden lg:flex items-center gap-1 px-2 py-2 hover:outline hover:outline-1 hover:outline-white rounded transition-all'
                  >
                    <div className='text-xs text-left'>
                      <p className='text-gray-400 leading-tight'>Hello, {user?.username || 'User'}</p>
                      <p className='font-semibold text-white leading-tight flex items-center gap-1'>
                        Account & Lists
                        <ChevronDown size={12} />
                      </p>
                    </div>
                  </button>

                  {showUserMenu && (
                    <div className='absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50'>
                      <Link to='/account' onClick={() => setShowUserMenu(false)} className='flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 text-[#0F1111] transition-colors'>
                        <User size={18} />
                        <span className='text-sm font-medium'>My Account</span>
                      </Link>
                      <Link to='/orders' onClick={() => setShowUserMenu(false)} className='flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 text-[#0F1111] transition-colors'>
                        <Package size={18} />
                        <span className='text-sm font-medium'>My Orders</span>
                      </Link>
                      <Link to='/wishlist' onClick={() => setShowUserMenu(false)} className='flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 text-[#0F1111] transition-colors'>
                        <Heart size={18} />
                        <span className='text-sm font-medium'>Wishlist</span>
                      </Link>
                      {isAdmin && (
                        <>
                          <div className='border-t border-gray-200 my-2'></div>
                          <Link to='/admin/dashboard' onClick={() => setShowUserMenu(false)} className='flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 text-[#0F1111] transition-colors'>
                            <Settings size={18} />
                            <span className='text-sm font-medium'>Admin Dashboard</span>
                          </Link>
                        </>
                      )}
                      <div className='border-t border-gray-200 my-2'></div>
                      <button onClick={handleLogout} className='flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 text-[#CC0C39] transition-colors w-full'>
                        <LogOut size={18} />
                        <span className='text-sm font-medium'>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to='/login' className='hidden lg:flex items-center gap-1 px-2 py-2 hover:outline hover:outline-1 hover:outline-white rounded transition-all'>
                  <div className='text-xs'>
                    <p className='text-gray-400 leading-tight'>Hello, Sign in</p>
                    <p className='font-semibold text-white leading-tight'>Account & Lists</p>
                  </div>
                </Link>
              )}

              {isAuthenticated && (
                <Link to='/orders' className='hidden lg:flex items-center px-2 py-2 hover:outline hover:outline-1 hover:outline-white rounded transition-all'>
                  <div className='text-xs'>
                    <p className='text-gray-400 leading-tight'>Returns</p>
                    <p className='font-semibold text-white leading-tight'>& Orders</p>
                  </div>
                </Link>
              )}

              {isAuthenticated && (
                <Link to='/wishlist' className='hidden lg:flex items-center gap-1 px-2 py-2 hover:outline hover:outline-1 hover:outline-white rounded transition-all relative'>
                  <Heart size={22} className='text-white' />
                  <span className='text-xs font-semibold text-white'>Wishlist</span>
                </Link>
              )}

              <Link to='/cart' className='flex items-center gap-1 px-2 py-2 hover:outline hover:outline-1 hover:outline-white rounded transition-all relative'>
                <div className='relative'>
                  <ShoppingCart size={24} className='text-white' />
                  {cartCount > 0 && (
                    <span className='absolute -top-1 -right-1 bg-[#FF9900] text-[#131921] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center'>
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
                </div>
                <span className='hidden lg:block text-sm font-semibold text-white'>Cart</span>
              </Link>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className='lg:hidden p-2 text-white hover:bg-[#232F3E] rounded'>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className='bg-[#232F3E] text-white hidden lg:block'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='flex items-center gap-6 py-2 text-sm'>
            <button className='flex items-center gap-2 px-3 py-1.5 hover:outline hover:outline-1 hover:outline-white rounded transition-all font-semibold'>
              <Menu size={18} />
              All Categories
            </button>
            {categories.map((category) => (
              <Link key={category.name} to={category.href} className='px-2 py-1.5 hover:outline hover:outline-1 hover:outline-white rounded transition-all whitespace-nowrap'>
                {category.name}
              </Link>
            ))}
            <Link to='/deals' className='px-2 py-1.5 hover:outline hover:outline-1 hover:outline-white rounded transition-all font-semibold text-[#FF9900]'>
              Today's Deals
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
