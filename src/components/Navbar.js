import { useState } from 'react';
import { Link } from 'react-router-dom';
import InstagramIcon from './icons/InstagramIcon';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Blog', to: '/#blog' },
  { label: 'Services', to: '/#services' },
  { label: 'Contact Us', to: '/#contact' },
];

const INSTAGRAM_URL = 'https://instagram.com/agrimonk.in';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">

      <nav className="bg-brand shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/images/logo-mark.png"
              alt="Agri Monk India"
              className="h-8 w-auto"
            />
            <span className="hidden sm:block text-xs text-white/70">
              Learn &middot; Implement &middot; Earn
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="font-medium text-white/90 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 bg-white text-brand px-5 py-3 rounded-xl font-semibold transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90"
          >
            <InstagramIcon size={18} />
            @agrimonk.in
          </a>

          <button
            type="button"
            className="lg:hidden text-2xl text-white"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>

        {open && (
          <div className="lg:hidden flex flex-col gap-4 px-6 pb-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="font-medium text-white/90 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 bg-white text-brand px-5 py-3 rounded-xl font-semibold w-fit"
            >
              <InstagramIcon size={18} />
              @agrimonk.in
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
