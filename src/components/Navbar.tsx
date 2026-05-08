import { useState, useEffect } from 'react';
import { Menu, X, Car } from 'lucide-react';
import { COLORS } from '../constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12"
            style={{ backgroundColor: COLORS.primary }}
          >
            <Car className="text-white w-6 h-6" />
          </div>
          <div>
            <span 
              className={`text-xl font-display font-bold ${isScrolled ? 'text-slate-900' : 'text-white'}`}
            >
              GRAND <span style={{ color: COLORS.accent }}>WHEELS</span>
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {['Home', 'Fleet', 'Services', 'About', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium tracking-wide hover:opacity-100 transition-opacity ${
                isScrolled ? 'text-slate-600 opacity-80' : 'text-white/80 opacity-100'
              } hover:text-accent`}
              style={{ color: item === 'Fleet' ? COLORS.accent : undefined }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            className={`text-sm font-medium ${isScrolled ? 'text-slate-900' : 'text-white'}`}
          >
            Login
          </button>
          <button 
            className="px-6 py-2.5 rounded-full text-sm font-medium text-white hover:shadow-lg transition-shadow"
            style={{ backgroundColor: COLORS.primary }}
          >
            Register
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? 'text-slate-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 p-6 md:hidden shadow-2xl flex flex-col gap-6 animate-in fade-in slide-in-from-top-4">
          {['Home', 'Fleet', 'Services', 'About', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-slate-800 text-lg font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="h-px bg-gray-100 w-full" />
          <div className="grid grid-cols-2 gap-4">
            <button className="py-3 rounded-xl border border-gray-200 text-slate-800 font-medium">Login</button>
            <button 
              className="py-3 rounded-xl text-white font-medium shadow-md"
              style={{ backgroundColor: COLORS.primary }}
            >
              Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
