import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/content';
import BrandLogo from '@/components/BrandLogo';

interface NavbarProps {
  onEnquire: () => void;
}

export default function Navbar({ onEnquire }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-ink-950/90 backdrop-blur-md py-3 border-b border-white/5'
            : 'bg-transparent py-6'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="transition-opacity duration-300 hover:opacity-80"
          >
            <BrandLogo compact />
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-xs uppercase tracking-widest-2 font-light transition-colors duration-300 hover:text-champagne-400 ${
                  scrolled ? 'text-ivory-200' : 'text-ivory-100/80'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={onEnquire}
              className="text-xs uppercase tracking-widest-2 font-light border border-ivory-200/30 px-6 py-3 hover:bg-ivory-50 hover:text-ink-950 transition-all duration-300"
            >
              Enquire Now
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className={`lg:hidden transition-colors ${scrolled ? 'text-ivory-100' : 'text-ivory-50'}`}
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-ink-950" />
        <div className="relative h-full flex flex-col px-6 py-6">
          <div className="flex items-center justify-between mb-16">
            <BrandLogo compact />
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={24} strokeWidth={1.5} className="text-ivory-100" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left font-serif text-4xl text-ivory-100 py-3 border-b border-white/5 transition-all duration-500 hover:text-champagne-400 hover:pl-4"
                style={{
                  opacity: menuOpen ? 0 : 1,
                  transform: menuOpen ? 'translateY(20px)' : 'translateY(0)',
                  animation: menuOpen
                    ? `fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.08}s forwards`
                    : 'none',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-4">
            <button
              onClick={() => {
                setMenuOpen(false);
                onEnquire();
              }}
              className="text-center text-xs uppercase tracking-widest-2 border border-ivory-200/30 py-4 text-ivory-100 hover:bg-ivory-50 hover:text-ink-950 transition-all duration-300"
            >
              Enquire Now
            </button>
            <a
              href="https://wa.me/919000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-xs uppercase tracking-widest-2 text-ivory-200/60"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
