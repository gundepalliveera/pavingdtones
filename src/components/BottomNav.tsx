import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Image, Phone } from 'lucide-react';

export default function BottomNav() {
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Products', path: '/products', icon: LayoutGrid },
        { name: 'Projects', path: '/projects', icon: Image },
        { name: 'Contact', path: '/contact', icon: Phone },
    ];

    const isActive = (path: string) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 z-50 px-2 py-2 pb-safe">
            <div className="flex justify-around items-center">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex flex-col items-center justify-center w-full px-2 py-1 rounded-lg transition-colors ${active ? 'text-[#00E65B]' : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            <Icon className={`w-6 h-6 mb-1 ${active ? 'animate-pulse' : ''}`} strokeWidth={active ? 2.5 : 2} />
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
