import React from 'react';

const ResponsiveProduct = () => {
  const relatedPosts = [
    {
      id: 1,
      title: 'The History of Nigerian Cuisine',
      image: '🍲',
      date: 'Nov 5, 2025',
      readTime: '4 min'
    },
    {
      id: 2,
      title: 'Traditional Fashion Trends',
      image: '👘',
      date: 'Nov 3, 2025',
      readTime: '6 min'
    },
    {
      id: 3,
      title: 'Nigerian Music Evolution',
      image: '🎵',
      date: 'Nov 1, 2025',
      readTime: '5 min'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Featured Image Section */}
      <div className="relative h-96 bg-gradient-to-br from-green-600 to-green-800 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-9xl opacity-20">
          🇳🇬
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="text-white">
            <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Culture & Food
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
              The Rich Heritage of Nigerian Jollof Rice
            </h1>
          </div>
        </div>
      </div>

      {/* Article Metadata */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-bold">
                AO
              </div>
              <div>
                <p className="font-semibold text-gray-900">Adebayo Okonkwo</p>
                <p className="text-xs">Food Historian</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>November 10, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>8 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>2.3k views</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area - Two Column Layout on Desktop */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 2/3 width on desktop */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  Jollof rice is more than just a dish in Nigeria; it's a cultural icon that brings families together and sparks friendly debates across West Africa. This beloved one-pot meal has become a symbol of Nigerian cuisine worldwide.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  Origins and History
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  The origins of Jollof rice can be traced back to the ancient Wolof Empire in Senegal, where it was known as "thieboudienne." As trade routes expanded across West Africa, the dish evolved and adapted to local tastes and ingredients. Nigerian Jollof rice developed its distinctive flavor profile through the use of indigenous spices and cooking techniques.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  The Perfect Jollof
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Creating the perfect pot of Jollof rice is considered an art form in Nigerian households. The key lies in achieving the right balance of tomatoes, peppers, and spices, while ensuring the rice develops that coveted "party rice" texture – slightly crispy at the bottom, with each grain perfectly separated yet infused with flavor.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  Cultural Significance
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Jollof rice is a staple at Nigerian celebrations, from weddings to naming ceremonies. The dish has become so culturally significant that it's sparked the famous "Jollof Wars" – friendly competition between West African nations about who makes the best version. Nigerian Jollof, with its smoky flavor and vibrant red color, has earned legions of devoted fans worldwide.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  Modern Variations
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  While traditionalists stick to the classic recipe, modern chefs have experimented with various adaptations. From seafood Jollof to vegetarian versions, the dish continues to evolve while maintaining its essential character. Some restaurants now offer fusion versions that incorporate international ingredients while respecting the dish's Nigerian roots.
                </p>

                <div className="bg-green-50 border-l-4 border-green-600 p-6 my-8 rounded-r-lg">
                  <p className="text-green-900 italic">
                    "Jollof rice is not just food – it's an experience, a tradition, and a connection to our heritage that transcends generations."
                  </p>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  Today, Nigerian Jollof rice has gained international recognition, featured in restaurants from London to New York. Food bloggers and chefs worldwide attempt to recreate its magic, though many agree that nothing quite compares to a pot made by a Nigerian grandmother using techniques passed down through generations.
                </p>
              </div>

              {/* Share Section */}
              <div className="border-t border-gray-200 mt-12 pt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Share this article</h3>
                <div className="flex gap-3">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Facebook
                  </button>
                  <button className="bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600 transition-colors">
                    Twitter
                  </button>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    WhatsApp
                  </button>
                  <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                    Copy Link
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar - 1/3 width on desktop */}
          <div className="lg:col-span-1">
            {/* Author Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">About the Author</h3>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  AO
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Adebayo Okonkwo</p>
                  <p className="text-sm text-gray-600">Food Historian & Chef</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4">
                Adebayo specializes in documenting traditional Nigerian cuisine and has published three books on West African culinary heritage.
              </p>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                Follow Author
              </button>
            </div>

            {/* Related Posts */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Related Posts</h3>
              <div className="space-y-4">
                {relatedPosts.map(post => (
                  <a
                    key={post.id}
                    href="#"
                    className="block group"
                  >
                    <div className="flex gap-3">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                        {post.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors text-sm mb-1 line-clamp-2">
                          {post.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl shadow-lg p-6 mt-6 text-white">
              <h3 className="text-lg font-bold mb-2">Stay Updated</h3>
              <p className="text-sm text-green-100 mb-4">
                Get the latest articles on Nigerian culture and cuisine delivered to your inbox.
              </p>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 rounded-lg text-gray-900 mb-3"
              />
              <button className="w-full bg-white text-green-600 py-2 rounded-lg hover:bg-green-50 transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveProduct;