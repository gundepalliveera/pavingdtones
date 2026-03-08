import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = isHomePage && !isScrolled;
  const navPosition = isHomePage ? 'fixed' : 'sticky';

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Applications', path: '/applications' },
    { name: 'Projects', path: '/projects' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  return (
    <nav className={`${navPosition} top-0 w-full z-50 transition-all duration-300 ${isTransparent ? 'bg-transparent py-2' : 'bg-white border-b border-gray-100 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-1">
              <img
                src="/logo.png"
                alt="Pavingstones Logo"
                className="h-20 w-auto object-contain"
                style={{
                  filter: isTransparent
                    ? 'brightness(10) drop-shadow(0 0 6px rgba(255,255,255,0.8))'
                    : 'none',
                }}
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors ${isActive(link.path)
                  ? (isTransparent ? 'text-white font-bold' : 'text-[#00E65B]')
                  : (isTransparent ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <button type="submit" className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <Search className={`w-4 h-4 transition-colors hover:text-[#00E65B] ${isTransparent ? 'text-white/60' : 'text-gray-400'}`} />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className={`pl-9 pr-4 py-2 border rounded-full text-sm focus:outline-none transition-all w-48 ${isTransparent
                  ? 'bg-white/10 border-white/20 text-white placeholder-white/60 focus:bg-white/20 focus:border-white/40'
                  : 'bg-gray-50 border-transparent text-gray-900 focus:bg-white focus:border-gray-200'
                  }`}
              />
            </form>
            <Link
              to="/contact"
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${isTransparent
                ? 'bg-white text-gray-900 hover:bg-gray-100'
                : 'bg-[#00E65B] hover:bg-[#00CC52] text-white'
                }`}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile search & menu button */}
          <div className="flex items-center gap-3 md:hidden">
            <form onSubmit={handleSearch} className="relative">
              <button type="submit" className="absolute left-2.5 top-1/2 transform -translate-y-1/2">
                <Search className={`w-3.5 h-3.5 transition-colors ${isTransparent ? 'text-white/80' : 'text-gray-400'}`} />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className={`pl-8 pr-3 py-2 border rounded-full text-sm focus:outline-none transition-all flex-grow min-w-[140px] xs:min-w-[180px] ${isTransparent
                  ? 'bg-white/10 border-white/20 text-white placeholder-white/60 focus:bg-white/20 focus:ring-1 focus:ring-white/40'
                  : 'bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-[#00E65B] focus:ring-1 focus:ring-[#00E65B]/20'
                  }`}
              />
            </form>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none p-1 -mr-1 transition-colors ${isTransparent ? 'text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path) ? 'text-[#00E65B] bg-green-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-2">
              <Link
                to="/contact"
                className="block w-full text-center bg-[#00E65B] text-white px-4 py-2 rounded-md font-medium"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
