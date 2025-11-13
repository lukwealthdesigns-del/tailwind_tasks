import { useState } from 'react';

function ECommerceHomepage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState(3);

  // Navigation data
  const navigationLinks = [
    { name: 'Home', href: '#' },
    { name: 'Products', href: '#' },
    { name: 'Categories', href: '#' },
    { name: 'Deals', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  // Categories data
  const categories = [
    { id: 1, name: 'Food & Groceries', icon: '🍚', count: '45 items', color: 'green' },
    { id: 2, name: 'Fashion', icon: '👗', count: '89 items', color: 'purple' },
    { id: 3, name: 'Electronics', icon: '📱', count: '32 items', color: 'blue' },
    { id: 4, name: 'Home & Living', icon: '🏠', count: '67 items', color: 'orange' },
    { id: 5, name: 'Beauty & Care', icon: '💄', count: '54 items', color: 'pink' },
    { id: 6, name: 'Sports', icon: '⚽', count: '28 items', color: 'red' },
  ];

  // Products data
  const products = [
    {
      id: 1,
      name: 'Jollof Rice Pack',
      price: '1,500',
      originalPrice: '2,000',
      image: '🍚',
      category: 'Food',
      rating: 4.8,
      reviews: 124,
      isNew: true,
      discount: 25
    },
    {
      id: 2,
      name: 'Ankara Fabric',
      price: '5,000',
      originalPrice: '6,500',
      image: '👗',
      category: 'Fashion',
      rating: 4.6,
      reviews: 89,
      isNew: false,
      discount: 23
    },
    {
      id: 3,
      name: 'Suya Spice Kit',
      price: '1,000',
      originalPrice: '',
      image: '🌶️',
      category: 'Food',
      rating: 4.9,
      reviews: 203,
      isNew: true,
      discount: 0
    },
    {
      id: 4,
      name: 'Palm Wine',
      price: '1,200',
      originalPrice: '1,500',
      image: '🍶',
      category: 'Drinks',
      rating: 4.7,
      reviews: 156,
      isNew: false,
      discount: 20
    },
    {
      id: 5,
      name: 'Agbada Set',
      price: '25,000',
      originalPrice: '30,000',
      image: '🎩',
      category: 'Fashion',
      rating: 4.5,
      reviews: 67,
      isNew: true,
      discount: 17
    },
    {
      id: 6,
      name: 'Chin Chin Pack',
      price: '500',
      originalPrice: '',
      image: '🍪',
      category: 'Snacks',
      rating: 4.8,
      reviews: 289,
      isNew: false,
      discount: 0
    },
    {
      id: 7,
      name: 'Adire Fabric',
      price: '8,000',
      originalPrice: '10,000',
      image: '🎨',
      category: 'Fashion',
      rating: 4.4,
      reviews: 92,
      isNew: true,
      discount: 20
    },
    {
      id: 8,
      name: 'Plantain Chips',
      price: '300',
      originalPrice: '',
      image: '🍌',
      category: 'Snacks',
      rating: 4.9,
      reviews: 178,
      isNew: false,
      discount: 0
    }
  ];

  const addToCart = (productName) => {
    setCartItems(prev => prev + 1);
    alert(`${productName} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* === RESPONSIVE NAVBAR === */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  N
                </div>
                <span className="text-xl font-bold text-gray-800 hidden sm:block">
                  NaijaStore
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1 max-w-2xl">
              <div className="flex space-x-8">
                {navigationLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Search */}
              <button className="p-2 text-gray-700 hover:text-green-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>

              {/* Cart */}
              <button className="relative p-2 text-gray-700 hover:text-green-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21"/>
                </svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems}
                </span>
              </button>

              {/* Login Button */}
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`
            md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}>
            <div className="py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4">
                {navigationLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-700 hover:text-green-600 font-medium py-2 transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 text-left transition-colors">
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* === HERO SECTION === */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-800 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="text-2xl">🇳🇬</span>
                <span className="text-sm font-semibold">Authentic Nigerian Products</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                Discover Amazing Nigerian Products
              </h1>
              
              <p className="text-lg md:text-xl text-green-100 mb-8 leading-relaxed">
                Shop the finest selection of Nigerian foods, fashion, crafts, and more. 
                Supporting local businesses, delivering excellence nationwide.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-lg hover:shadow-xl">
                  Shop Now
                </button>
                <button className="bg-transparent border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors">
                  Learn More
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12">
                <div>
                  <div className="text-3xl md:text-4xl font-bold">500+</div>
                  <div className="text-green-200 text-sm">Products</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold">10k+</div>
                  <div className="text-green-200 text-sm">Customers</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold">36</div>
                  <div className="text-green-200 text-sm">States</div>
                </div>
              </div>
            </div>
            
            {/* Right Content */}
            <div className="hidden md:block">
              <div className="relative">
                <div className="w-full h-96 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-6xl">
                  🛒
                </div>
                
                {/* Floating Cards */}
                <div className="absolute -top-4 -right-4 bg-white text-gray-800 p-4 rounded-lg shadow-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <div className="font-bold">4.9/5</div>
                      <div className="text-xs text-gray-600">Customer Rating</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 bg-white text-gray-800 p-4 rounded-lg shadow-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🚚</span>
                    <div>
                      <div className="font-bold">Free Delivery</div>
                      <div className="text-xs text-gray-600">Nationwide</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === CATEGORIES SECTION === */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600">Explore our wide range of Nigerian products</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-2xl shadow-lg p-6 text-center group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === FEATURED PRODUCTS SECTION === */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">Best selling items this week</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-500 hover:shadow-2xl hover:border-green-300 hover:scale-105 cursor-pointer"
              >
                
                {/* Product Image */}
                <div className="relative h-48 bg-gradient-to-br from-green-100 to-green-200 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-6xl transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6">
                    {product.image}
                  </div>
                  
                  {/* Badges */}
                  {product.discount > 0 && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full transition-transform duration-300 group-hover:scale-110">
                      {product.discount}% OFF
                    </div>
                  )}
                  {product.isNew && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full transition-transform duration-300 group-hover:scale-110">
                      NEW
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="text-sm text-green-600 font-semibold uppercase tracking-wide mb-2">
                    {product.category}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-green-600 line-clamp-1">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline justify-between mb-6">
                    <div className="flex items-baseline">
                      <span className="text-2xl font-bold text-green-600">₦{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₦{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button 
                    onClick={() => addToCart(product.name)}
                    className="w-full bg-green-600 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 hover:bg-green-700 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <button className="bg-white border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-all duration-300">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  N
                </div>
                <span className="text-xl font-bold">NaijaStore</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner for authentic Nigerian products. Delivering quality and tradition to your doorstep.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.22 14.815 3.73 13.664 3.73 12.367s.49-2.448 1.396-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.906.875 1.396 2.026 1.396 3.323s-.49 2.448-1.396 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Products</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Categories</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Track Order</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Size Guide</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-400 mb-4">Subscribe to get updates on new products and offers.</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-r-lg font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NaijaStore. All rights reserved. Proudly Nigerian 🇳🇬</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ECommerceHomepage;