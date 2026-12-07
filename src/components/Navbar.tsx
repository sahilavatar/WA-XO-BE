import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Leagues', href: '#leagues' },
  { label: 'Results', href: '#results' },
  { label: 'Membership', href: '#membership' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-sm border-b border-[#E2DDD6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand crest + wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-[#171110] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7F170E]"
        >
          <img
            src="./assets/waxobe-logo.png"
            alt="WA-XO-BE Archers emblem"
            className="h-9 w-auto object-contain mix-blend-multiply shrink-0"
          />
          <span>WA-XO-BE Archers</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A3F3D]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#7F170E] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7F170E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#friday-shoots"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F170E]"
          >
            Friday Night Shoot
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2DDD6] text-[#171110] hover:bg-[#F2EFEB] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#E2DDD6] bg-[#FAF9F7] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-2.5 text-base font-medium text-[#171110] rounded-md hover:bg-[#F2EFEB] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="block px-3 py-2.5 text-base font-medium text-[#171110] rounded-md hover:bg-[#F2EFEB] transition-colors"
          >
            Contact &amp; Directions
          </a>
          <div className="pt-2">
            <a
              href="#friday-shoots"
              onClick={handleLinkClick}
              className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors"
            >
              Friday Night Shoot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
