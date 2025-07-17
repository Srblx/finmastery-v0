import React from 'react';

// Navigation links selon l'image
const navigationLinks = [
  { href: '#', label: 'Accueil', active: true },
  { href: '#', label: 'Savoir-Faire' },
  { href: '#', label: 'Modules' },
  { href: '#', label: 'Contact' },
];

export default function Component() {
  return (
    <header className="bg-slate-900 px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo à gauche */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm5-18v4h3V3h-3z" />
            </svg>
          </div>
          <span className="text-white text-xl font-semibold">FinMastery</span>
        </div>

        {/* Navigation à droite */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className={`text-base font-medium transition-colors duration-200 ${
                link.active
                  ? 'text-blue-400 border-b-2 border-blue-400 pb-1'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Menu mobile */}
        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
