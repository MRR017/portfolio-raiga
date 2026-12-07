import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
  { name: 'Proyek', href: '#projects' },
  { name: 'Tentang', href: '#about' },
  { name: 'Kontak', href: '#contact' }
];

export default function Navbar({ logoText = 'Portfolio.' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isHome) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/${href}`);
    }
  };

  const cleanBrand = (logoText || 'Portfolio').replace(/\.$/, '');

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E5E4DF]'
          : 'bg-[#FAF9F6]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-18 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          to="/"
          className="font-serif-heading text-xl font-medium text-[#18181B] tracking-tight flex items-baseline"
        >
          <span>{cleanBrand}</span>
          <span className="text-[#2557D6]">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi Utama">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={isHome ? link.href : `/${link.href}`}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/admin"
            className="text-xs font-medium text-[#6E6D68] hover:text-[#18181B] px-3 py-1.5 rounded-full border border-[#E5E4DF] hover:border-[#D4D2CC] transition-colors"
          >
            Admin
          </Link>
          <a
            href={isHome ? '#contact' : '/#contact'}
            onClick={(e) => handleAnchorClick(e, '#contact')}
            className="text-sm font-medium bg-[#18181B] text-[#FAF9F6] hover:bg-[#2557D6] px-4 py-2 rounded-full transition-colors"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 rounded-lg text-[#18181B] hover:bg-[#F3F2EE] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#E5E4DF] px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Navigasi Mobile">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={isHome ? link.href : `/${link.href}`}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="text-base font-medium text-[#18181B] py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E5E4DF] flex items-center justify-between gap-3">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-[#52525B] px-4 py-2 rounded-full border border-[#E5E4DF]"
            >
              Panel Admin
            </Link>
            <a
              href={isHome ? '#contact' : '/#contact'}
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="text-sm font-medium bg-[#18181B] text-[#FAF9F6] px-5 py-2 rounded-full"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
