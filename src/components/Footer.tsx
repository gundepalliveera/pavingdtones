import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white pt-10 pb-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main grid: 2-col on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          {/* Brand — spans full width on mobile */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="relative">
                <img src="/logo.png" alt="Paving Stones Logo" className="h-10 w-auto" />
                <Star className="absolute -top-1 -right-1 w-4 h-4 text-[#00E65B] fill-current" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">Paving Stones</span>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              Premium paving stones crafted with precision and sustainable practices.
            </p>
            <div className="flex items-center gap-3 text-gray-500 text-xs">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-[#00E65B]" />
              <a href="https://maps.google.com/?q=Ameerpet, Hyderabad" target="_blank" rel="noopener noreferrer" className="hover:text-[#00E65B] transition-colors">
                Ameerpet, Hyderabad
              </a>
            </div>
            <div className="flex items-center gap-3 text-gray-500 text-xs">
              <Phone className="w-3.5 h-3.5 flex-shrink-0 text-[#00E65B]" />
              <a href="tel:+919391355707" className="hover:text-[#00E65B] transition-colors">
                +91 9391355707
              </a>
            </div>
            <div className="flex items-center gap-3 text-gray-500 text-xs">
              <Mail className="w-3.5 h-3.5 flex-shrink-0 text-[#00E65B]" />
              <a href="mailto:rangisettyamruthapriya@gmail.com" className="hover:text-[#00E65B] transition-colors">
                rangisettyamruthapriya@gmail.com
              </a>
            </div>
            <div className="flex gap-3 pt-1">
              <a href="https://www.instagram.com/pavnistones" className="text-gray-400 hover:text-white text-xs transition-colors">Instagram</a>
            </div>
          </div>

          {/* Quick Links + Company + Support — always 3-col in one row */}
          <div className="col-span-2 grid grid-cols-3 md:col-span-3 gap-4">

            {/* Products */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Products</h3>
              <ul className="space-y-3">
                <li><Link to="/products" className="text-gray-400 hover:text-white text-xs transition-colors">Our Catalog</Link></li>
                <li><Link to="/products?category=Interlocking+Paver" className="text-gray-400 hover:text-white text-xs transition-colors">Interlocking Pavers</Link></li>
                <li><Link to="/products?category=Cobblestone" className="text-gray-400 hover:text-white text-xs transition-colors">Cobblestones</Link></li>
                <li><Link to="/products?category=Wall+Cladding" className="text-gray-400 hover:text-white text-xs transition-colors">Wall Cladding</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Company</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-gray-400 hover:text-white text-xs transition-colors">About Us</Link></li>
                <li><Link to="/projects" className="text-gray-400 hover:text-white text-xs transition-colors">Projects</Link></li>
                <li><Link to="/applications" className="text-gray-400 hover:text-white text-xs transition-colors">Applications</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white text-xs transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Support</h3>
              <ul className="space-y-3">
                <li><Link to="/contact" className="text-gray-400 hover:text-white text-xs transition-colors">Get a Quote</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white text-xs transition-colors">Samples</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white text-xs transition-colors">Tech Info</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white text-xs transition-colors">Warranty</Link></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <p className="text-gray-600 text-xs">© 2024 Pavni Stones Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="text-gray-600 hover:text-white text-xs transition-colors">Privacy</Link>
            <Link to="#" className="text-gray-600 hover:text-white text-xs transition-colors">Terms</Link>
            <Link to="#" className="text-gray-600 hover:text-white text-xs transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
