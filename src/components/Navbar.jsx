import { useState } from 'react';
import logo from '../../assets/logo-text.png';

const navLinks = ['Home', 'Technologies', 'Projects', 'About', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Desktop: logo left */}
        <a href="#home" className="hidden md:flex items-center gap-2 shrink-0">
          <img src={logo} alt="Dev Stack logo" className="w-9 h-9 rounded-xl object-contain" />
          <span className="text-lg font-semibold text-gray-800">
            Dev <span className="font-bold text-gray-900">Stack</span>
          </span>
        </a>

        {/* Desktop center links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={`text-sm font-medium transition-colors ${
                  link === 'Home' ? 'text-pink-500' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop right buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#signin" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Sign In
          </a>
          <a
            href="#signup"
            className="brand-gradient text-white text-sm font-semibold px-5 py-2 rounded-full shadow-sm hover:opacity-90 transition"
          >
            Sign Up
          </a>
        </div>

        {/* Mobile: hamburger left, logo center, buttons right */}
        <div className="flex md:hidden items-center justify-between w-full">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          <a href="#home" className="flex items-center gap-2">
            <img src={logo} alt="Dev Stack logo" className="w-8 h-8 rounded-lg object-contain" />
            <span className="text-base font-semibold text-gray-800">
              Dev <span className="font-bold text-gray-900">Stack</span>
            </span>
          </a>
          <div className="flex items-center gap-2">
            <a href="#signin" className="text-xs font-medium text-gray-700">
              Sign In
            </a>
            <a
              href="#signup"
              className="brand-gradient text-white text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              Sign Up
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <ul className="px-4 py-3 space-y-2">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2 text-sm font-medium ${
                    link === 'Home' ? 'text-pink-500' : 'text-gray-600'
                  }`}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
