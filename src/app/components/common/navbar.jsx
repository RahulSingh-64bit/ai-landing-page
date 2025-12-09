'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Use Cases', href: '/use-cases' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand - AI-themed pill */}
          {/* <div className="shrink-0">
           
          </div> */}

          {/* Centered Links */}
          <div className="hidden md:flex space-x-8 mx-auto">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-700 hover:text-primary transition-colors duration-200 ease-(--ease-fluid) font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Button */}
          <div className="hidden md:block">
            <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors duration-200 ease-(--ease-fluid) font-medium">
              Request Demo
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md animate-slideDown">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-200 ease-(--ease-fluid) font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors duration-200 ease-(--ease-fluid) font-medium mt-2">
              Request Demo
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}