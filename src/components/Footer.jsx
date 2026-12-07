import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

const footerLinks = [
  { name: 'Proyek', href: '#projects' },
  { name: 'Tentang', href: '#about' },
  { name: 'Kontak', href: '#contact' }
];

export default function Footer({ logoText = 'Raiga.', ownerName = 'Raiga' }) {
  const cleanBrand = (logoText || 'Raiga').replace(/\.$/, '');
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleSectionClick = (e, href) => {
    e.preventDefault();
    if (isHome) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/${href}`);
    }
  };

  const scrollToTop = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
    }
  };

  return (
    <footer className="border-t border-[#E5E4DF] bg-[#FAF9F6] py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#52525B]">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif-heading text-base font-medium text-[#18181B] hover:text-[#2557D6] transition-colors"
          >
            {cleanBrand}
            <span className="text-[#2557D6]">.</span>
          </Link>
          <span className="text-[#D4D2CC]">•</span>
          <span className="text-xs">© {CURRENT_YEAR} {ownerName}</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium" aria-label="Navigasi Footer">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={isHome ? link.href : `/${link.href}`}
              onClick={(e) => handleSectionClick(e, link.href)}
              className="text-[#52525B] hover:text-[#2557D6] transition-colors cursor-pointer py-1"
            >
              {link.name}
            </a>
          ))}
          <Link
            to="/admin"
            className="text-[#52525B] hover:text-[#2557D6] transition-colors py-1"
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="inline-flex items-center gap-1 text-[#18181B] hover:text-[#2557D6] transition-colors cursor-pointer py-1"
          >
            <span>Atas</span>
            <ArrowUp size={13} />
          </button>
        </nav>
      </div>
    </footer>
  );
}
