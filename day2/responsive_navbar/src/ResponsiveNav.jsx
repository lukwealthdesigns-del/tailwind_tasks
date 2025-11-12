import React, { useState } from 'react';

const ResponsiveNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo - Left */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <span className="text-xl font-bold text-gray-800">NaijaStore</span>
            </div>

            {/* Desktop Navigation Links - Center */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Products
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                About
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Contact
              </a>
            </div>

            {/* Desktop Right Side - Cart & Login */}
            <div className="hidden md:flex items-center gap-4">
              {/* Cart Icon with Badge */}
              <button className="relative text-gray-700 hover:text-green-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  3
                </span>
              </button>

              {/* Login Button */}
              <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 hover:text-green-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu - Slides down when open */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-4 animate-fade-in">
              <div className="flex flex-col gap-4">
                {/* Mobile Navigation Links */}
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
                  Home
                </a>
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
                  Products
                </a>
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
                  About
                </a>
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
                  Contact
                </a>

                {/* Mobile Cart & Login */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button className="relative text-gray-700 hover:text-green-600 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                      3
                    </span>
                  </button>

                  <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex-1 ml-4">
                    Login
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Demo Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            🎯 Responsive Navbar Features
          </h2>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Logo on the left:</strong> Nigerian-themed circular logo with "N"</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Center navigation:</strong> Hidden on mobile, visible on desktop (md:flex)</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Right side elements:</strong> Cart icon with badge + Login button</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Hamburger menu:</strong> Only visible on mobile (md:hidden)</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Mobile menu:</strong> Slides down smoothly when toggled</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Flexbox layout:</strong> Uses justify-between for perfect spacing</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Nigerian green theme:</strong> Green-600 for primary elements</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Sticky navbar:</strong> Stays at top while scrolling</span>
            </p>
          </div>
        </div>

        {/* Breakpoint Info */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-900 mb-3">📱 Mobile View</h3>
            <ul className="space-y-2 text-blue-800 text-sm">
              <li>• Hamburger menu button visible</li>
              <li>• Navigation links hidden</li>
              <li>• Cart & login hidden in header</li>
              <li>• Mobile menu slides down with all items</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-900 mb-3">💻 Desktop View (768px+)</h3>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Hamburger menu hidden</li>
              <li>• Full navigation in center</li>
              <li>• Cart icon & login button visible</li>
              <li>• Clean horizontal layout</li>
            </ul>
          </div>
        </div>

        {/* Sample Content to Test Sticky Navbar */}
        <div className="mt-8 space-y-4">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Scroll to Test Sticky Navbar</h3>
            <p className="text-gray-600">The navbar stays at the top as you scroll down the page.</p>
          </div>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Sample Content Block {i + 1}</h4>
              <p className="text-gray-600">
                This is sample content to demonstrate the sticky navbar behavior. 
                Notice how the navigation bar remains fixed at the top of the viewport.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResponsiveNav;