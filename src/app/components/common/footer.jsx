'use client';

import { Mail, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const footerLinks = {
  Product: ['Features', 'Use Cases', 'Pricing', 'Integrations', 'API'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  Resources: ['Documentation', 'Help Center', 'Community', 'Webinars', 'Status'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
};

export default function Footer() {
  return (
    <footer className="bg-[#0F172B] text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Left: Logo + Description + Newsletter */}
          <div className="lg:col-span-5">
            
            <p className="text-gray-400 mb-6 max-w-md">
              Transform your business with intelligent automation. Work smarter, not harder.
            </p>

            <p className="text-sm mb-4">Subscribe to our newsletter</p>
            <form className="flex gap-0 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 bg-gray-900/70 border border-gray-800 rounded-l-xl focus:outline-none focus:border-primary focus:bg-gray-900 transition-all placeholder-gray-500"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-blue-500 text-white px-6 rounded-r-xl transition-colors flex items-center justify-center"
              >
                <Mail size={20} />
              </button>
            </form>
          </div>

          {/* Right: Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-white font-semibold mb-5">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500">
            © 2025. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}