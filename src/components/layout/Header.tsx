import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { ROUTES } from '@/config/routes.config';
import Button from '@/components/ui/Button';
// Import de l'image locale
import logoImage from '@/assets/images/LOGO.png';

const NAV_LINKS = [
  { label: 'Accueil', path: ROUTES.HOME },
  { label: 'Orientation', path: ROUTES.ORIENTATION },
  { label: 'Guide', path: ROUTES.GUIDE },
  { label: 'À propos', path: ROUTES.ABOUT },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const showWhiteBg = scrolled || !isHome;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
        showWhiteBg
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-[68px]">
        {/* Logo avec image locale */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src={logoImage}
              alt="EduMatch Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span
              className={cn(
                'font-display font-bold text-lg leading-none transition-colors',
                showWhiteBg ? 'text-gray-800' : 'text-white'
              )}
            >
              EduMatch
            </span>
            <span
              className={cn(
                'block text-[9.5px] tracking-[1.5px] uppercase transition-colors',
                showWhiteBg ? 'text-gray-400' : 'text-white/60'
              )}
            >
              Orientation intelligente
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors',
                location.pathname === link.path
                  ? 'text-emerald-600'
                  : showWhiteBg
                  ? 'text-gray-500 hover:text-emerald-600'
                  : 'text-white/80 hover:text-emerald-400'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link to={ROUTES.ORIENTATION}>
            <Button size="sm">Commencer</Button>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            'md:hidden p-2 rounded-lg transition-colors',
            showWhiteBg ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
          )}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 pb-5 animate-fade-in">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'block py-3 text-base font-medium border-b border-gray-50',
                location.pathname === link.path ? 'text-emerald-600' : 'text-gray-600'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link to={ROUTES.ORIENTATION} className="block mt-4">
            <Button className="w-full">Commencer le test</Button>
          </Link>
        </div>
      )}
    </header>
  );
}