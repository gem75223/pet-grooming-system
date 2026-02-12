import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path
            ? 'bg-[#CDDC39] text-[#1D8AE7] rotate-2 shadow-sm'
            : 'text-white hover:text-[#CDDC39] hover:bg-white/10 hover:-rotate-2';
    };

    const navLinks = [
        { path: '/customers', label: '👥 顧客' },
        { path: '/pets', label: '🐾 萌寵' },
        { path: '/appointments', label: '✂️ 預約' },
        { path: '/coupons', label: '🦴 優惠' },
        { path: '/notifications', label: '🔔 通知' },
    ];

    return (
        <nav className="sticky top-4 z-50 mx-4">
            <div className="bg-[#1565C0]/90 backdrop-blur-md px-6 py-4 flex justify-between items-center rounded-full border-4 border-[#42A5F5] shadow-[0px_8px_0px_rgba(0,0,0,0.1)]">
                <Link to="/" className="text-2xl font-black text-white flex items-center gap-2 hover:scale-105 transition-transform drop-shadow-md">
                    <span className="text-3xl bg-white rounded-full p-1 border-2 border-[#1D8AE7]">🐶</span>
                    <span>悟空梨<span className="text-sm font-medium opacity-90 ml-2">寵物美容</span></span>
                </Link>
                <div className="hidden md:flex space-x-3">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${isActive(link.path)}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
